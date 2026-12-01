import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createServiceClient } from '@/lib/supabase'
import { resend, FROM_EMAIL, ADMIN_EMAIL } from '@/lib/resend'
import { markCheckoutAbandoned } from '@/lib/stripe-events'

type Service = ReturnType<typeof createServiceClient>

// Stripe ids live in counties_private (service role only), never on counties,
// which every staff member of the county can read. Keyed by county id.
async function saveStripeIds(
  supabase: Service,
  supabaseUserId: string,
  ids: { stripe_customer_id: string; stripe_subscription_id: string | null },
) {
  const { data: county } = await supabase
    .from('counties')
    .select('id')
    .eq('supabase_user_id', supabaseUserId)
    .maybeSingle()
  if (!county) return
  const { error } = await supabase
    .from('counties_private')
    .upsert({ county_id: county.id, ...ids, updated_at: new Date().toISOString() }, { onConflict: 'county_id' })
  if (error) console.error('[webhook] counties_private upsert failed:', error.message, { countyId: county.id })
}

async function countyIdForSubscription(supabase: Service, subscriptionId: string): Promise<string | null> {
  const { data } = await supabase
    .from('counties_private')
    .select('county_id')
    .eq('stripe_subscription_id', subscriptionId)
    .maybeSingle()
  return data?.county_id ?? null
}

// Default to TEST — live requires an explicit STRIPE_MODE=live opt-in, mirroring
// /api/signup so the webhook always agrees with the mode signup ran in. Resolves
// both the secret key and the webhook signing secret for the active mode.
function getStripeContext() {
  const isTest = process.env.STRIPE_MODE !== 'live'
  const key = isTest ? process.env.TEST_STRIPE_SECRET_KEY! : process.env.STRIPE_SECRET_KEY!
  const webhookSecret = isTest
    ? process.env.TEST_STRIPE_WEBHOOK_SECRET!
    : process.env.STRIPE_WEBHOOK_SECRET!
  return { stripe: new Stripe(key), webhookSecret }
}

export async function POST(request: NextRequest) {
  const { stripe, webhookSecret } = getStripeContext()
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const supabase = createServiceClient()

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const supabaseUserId = session.metadata?.supabase_user_id
      const customerId = typeof session.customer === 'string' ? session.customer : session.customer?.id
      const subscriptionId = typeof session.subscription === 'string' ? session.subscription : session.subscription?.id
      const plan = session.metadata?.plan || 'monthly'

      if (supabaseUserId && customerId) {
        await supabase
          .from('counties')
          .update({
            subscription_status: session.payment_status === 'paid' ? 'active' : 'trialing',
          })
          .eq('supabase_user_id', supabaseUserId)
        await saveStripeIds(supabase, supabaseUserId, {
          stripe_customer_id: customerId,
          stripe_subscription_id: subscriptionId || null,
        })

        const { data: county } = await supabase
          .from('counties')
          .select('id, secretary_name')
          .eq('supabase_user_id', supabaseUserId)
          .maybeSingle()

        if (county) {
          const { error: spError } = await supabase
            .from('staff_profiles')
            .upsert(
              {
                id: supabaseUserId,
                full_name: county.secretary_name || '',
                role: 'admin',
                county_id: county.id,
                archived: false,
              },
              { onConflict: 'id', ignoreDuplicates: true }
            )

          if (spError) {
            console.error('[webhook] staff_profiles provision failed:', spError.message, { supabaseUserId, countyId: county.id })
            await supabase.from('audit_log').insert({
              user_id: supabaseUserId,
              action: 'county_created',
              metadata: {
                error: spError.message,
                context: 'staff_profiles_provision_failed',
                county_id: county.id,
              },
              created_at: new Date().toISOString(),
            })
          }
        }
      }

      if (customerId && session.metadata?.secretary_name) {
        await stripe.customers.update(customerId, {
          name: session.metadata.secretary_name,
          metadata: {
            county_union_name: session.metadata.county_union_name || '',
            governing_body: session.metadata.governing_body || '',
          },
        })
      }
      break
    }

    case 'checkout.session.expired': {
      // Started paying for a sign-up, never finished. Only a county still
      // pending_payment is marked abandoned; the app's daily job deletes it
      // after 14 days if it is completely empty.
      await markCheckoutAbandoned(supabase, event.data.object as Stripe.Checkout.Session)
      break
    }

    case 'customer.subscription.created': {
      const subscription = event.data.object as Stripe.Subscription

      // Shared Stripe account: this endpoint receives EVERY product's subscription
      // events. Genuine CountyConsent signups carry supabase_user_id in the
      // subscription metadata (set in /api/signup). If it's absent, the sub belongs
      // to another product on the account (e.g. SportConsent) — ignore it so we
      // never email their customers or write foreign rows.
      const supabaseUserId = subscription.metadata?.supabase_user_id
      if (!supabaseUserId) break

      const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer

      const email = customer.email
      const name = customer.name || subscription.metadata?.secretary_name || ''
      const plan = subscription.items.data[0]?.price?.recurring?.interval === 'year' ? 'annual' : 'monthly'

      await supabase
        .from('counties')
        .update({ subscription_status: subscription.status })
        .eq('supabase_user_id', supabaseUserId)
      await saveStripeIds(supabase, supabaseUserId, {
        stripe_customer_id: customer.id,
        stripe_subscription_id: subscription.id,
      })

      await supabase.from('subscribers').upsert({
        stripe_customer_id: customer.id,
        stripe_subscription_id: subscription.id,
        email,
        name,
        plan,
        status: subscription.status,
      }, { onConflict: 'stripe_subscription_id' })

      const appLoginUrl = `${process.env.NEXT_PUBLIC_APP_LOGIN_URL || 'https://countyconsent.uk'}/login`

      if (email) {
        await resend.emails.send({
          from: FROM_EMAIL,
          to: email,
          subject: 'Welcome to CountyConsent',
          html: `
            <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto; color: #111827;">
              <div style="background: #166534; padding: 24px; border-radius: 12px 12px 0 0;">
                <h1 style="color: white; margin: 0; font-size: 20px; font-weight: 700;">CountyConsent</h1>
              </div>
              <div style="background: #f9fafb; padding: 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
                <h2 style="color: #111827; font-size: 22px; margin: 0 0 12px;">Welcome to CountyConsent${name ? `, ${name}` : ''}.</h2>
                <p style="color: #4b5563; line-height: 1.6; margin: 0 0 16px;">
                  Your <strong>${plan === 'annual' ? 'annual' : 'monthly'}</strong> subscription is now active.
                </p>
                <p style="color: #4b5563; line-height: 1.6; margin: 0 0 24px;">
                  Use the email address and password you chose during signup to log in to your dashboard.
                  If you haven't yet, first confirm your email address using the link we sent you when you signed up.
                </p>
                <a href="${appLoginUrl}"
                  style="display: inline-block; background: linear-gradient(135deg, #155230, #1a6b3e); color: white; text-decoration: none; font-weight: 600; font-size: 15px; padding: 14px 28px; border-radius: 10px; margin-bottom: 24px;">
                  Log in to your dashboard &rarr;
                </a>
                <p style="color: #6b7280; font-size: 13px; line-height: 1.5; margin: 0 0 24px;">
                  If the button above doesn't work, copy and paste this link into your browser:<br />
                  <a href="${appLoginUrl}" style="color: #166534;">${appLoginUrl}</a>
                </p>
                <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
                <p style="color: #9ca3af; font-size: 13px; margin: 0;">
                  CountyConsent — GDPR-compliant digital consent for county golf unions
                </p>
              </div>
            </div>
          `,
        })

        await resend.emails.send({
          from: FROM_EMAIL,
          to: ADMIN_EMAIL,
          subject: `New subscriber: ${name || email} (${plan})`,
          html: `<p>New CountyConsent subscriber.</p>
          <ul>
            <li><strong>Name:</strong> ${name || '—'}</li>
            <li><strong>Email:</strong> ${email}</li>
            <li><strong>Plan:</strong> ${plan}</li>
            <li><strong>Status:</strong> ${subscription.status}</li>
            <li><strong>Stripe Customer:</strong> ${customer.id}</li>
          </ul>`,
        })
      }
      break
    }

    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription
      if (!subscription.metadata?.supabase_user_id) break
      const updatedCountyId = await countyIdForSubscription(supabase, subscription.id)
      if (updatedCountyId) {
        await supabase
          .from('counties')
          .update({ subscription_status: subscription.status })
          .eq('id', updatedCountyId)
      }
      await supabase
        .from('subscribers')
        .update({ status: subscription.status })
        .eq('stripe_subscription_id', subscription.id)
      break
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription
      if (!subscription.metadata?.supabase_user_id) break
      const deletedCountyId = await countyIdForSubscription(supabase, subscription.id)
      if (deletedCountyId) {
        await supabase
          .from('counties')
          .update({ subscription_status: 'cancelled' })
          .eq('id', deletedCountyId)
      }
      await supabase
        .from('subscribers')
        .update({ status: 'cancelled' })
        .eq('stripe_subscription_id', subscription.id)

      const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer
      if (customer.email) {
        await resend.emails.send({
          from: FROM_EMAIL,
          to: customer.email,
          subject: 'Your CountyConsent subscription has been cancelled',
          html: `
            <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto;">
              <h2 style="color: #111827;">Your subscription has been cancelled</h2>
              <p style="color: #4b5563; line-height: 1.6;">
                Your CountyConsent subscription has been cancelled. You'll retain access until the end of your current billing period.
              </p>
              <p style="color: #4b5563; line-height: 1.6;">
                If you cancelled by mistake or would like to resubscribe, reply to this email and we'll sort it for you.
              </p>
            </div>
          `,
        })
      }
      break
    }

    case 'invoice.payment_failed': {
      const invoice = event.data.object as Stripe.Invoice
      // Only act on invoices for genuine CountyConsent subscriptions (shared account).
      // Stripe v22 (basil): subscription metadata lives under parent.subscription_details.
      const invoiceSubMeta = (invoice as any).parent?.subscription_details?.metadata
      if (!invoiceSubMeta?.supabase_user_id) break
      const customerId = typeof invoice.customer === 'string' ? invoice.customer : invoice.customer?.id
      if (customerId) {
        const customer = await stripe.customers.retrieve(customerId) as Stripe.Customer
        if (customer.email) {
          await resend.emails.send({
            from: FROM_EMAIL,
            to: customer.email,
            subject: 'Action required: CountyConsent payment failed',
            html: `
              <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto;">
                <h2 style="color: #111827;">Payment failed</h2>
                <p style="color: #4b5563; line-height: 1.6;">
                  We weren't able to process your latest CountyConsent payment. Please update your payment details to keep your account active.
                </p>
                <p style="color: #4b5563; line-height: 1.6;">
                  Reply to this email if you need any help.
                </p>
              </div>
            `,
          })
        }
      }
      break
    }

    default:
      break
  }

  return NextResponse.json({ received: true })
}
