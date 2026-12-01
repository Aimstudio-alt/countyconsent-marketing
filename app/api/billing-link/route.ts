import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { createSignupCheckout, getStripeClient } from '@/lib/checkout'
import { portalSessionParams } from '@/lib/portal-config'

// POST /api/billing-link — called server-to-server by the app's
// /api/billing/resume-checkout with the signed-in user's own Supabase access
// token (Authorization: Bearer <token>). Returns { url } for the user's OWN
// county only:
//   * an unpaid, abandoned or cancelled card sign-up → a new Checkout session
//   * a subscription with a Stripe customer (e.g. past_due) → the Stripe
//     customer portal, to update the card
// Invoice accounts get 409 (they pay by invoice, not here). Only the county
// owner can get a link.
export async function POST(request: NextRequest) {
  const auth = request.headers.get('authorization')
  const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createServiceClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser(token)
  if (userError || !user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: county } = await supabase
    .from('counties')
    .select('id, county_union_name, governing_body, secretary_name, email, phone, account_type, subscription_status, payment_method')
    .eq('supabase_user_id', user.id)
    .maybeSingle()
  if (!county) return NextResponse.json({ error: 'No account found for this user.' }, { status: 404 })
  if (county.payment_method === 'invoice') {
    return NextResponse.json({ error: 'This account is paid by invoice.' }, { status: 409 })
  }

  try {
    const { data: priv } = await supabase
      .from('counties_private')
      .select('stripe_customer_id, stripe_subscription_id')
      .eq('county_id', county.id)
      .maybeSingle()

    const appLoginUrl = process.env.NEXT_PUBLIC_APP_LOGIN_URL || 'https://countyconsent.uk'
    const reusable = ['past_due', 'active', 'trialing'].includes(county.subscription_status ?? '')
    if (reusable && priv?.stripe_customer_id) {
      const { stripe } = getStripeClient()
      // CountyConsent's own portal configuration (STRIPE_PORTAL_CONFIG_ID),
      // so the portal shows our name, links and return URL.
      const portal = await stripe.billingPortal.sessions.create(
        portalSessionParams(priv.stripe_customer_id, `${appLoginUrl}/dashboard`, process.env.STRIPE_PORTAL_CONFIG_ID),
      )
      return NextResponse.json({ url: portal.url })
    }

    const session = await createSignupCheckout({
      supabaseUserId: user.id,
      email: user.email ?? county.email,
      accountType: county.account_type === 'golf_club' ? 'golf_club' : 'county_union',
      countyUnionName: county.county_union_name,
      governingBody: county.governing_body,
      secretaryName: county.secretary_name,
      phone: county.phone,
    })
    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('[billing-link]', err instanceof Error ? err.message : String(err))
    return NextResponse.json({ error: 'Could not create a payment link.' }, { status: 500 })
  }
}
