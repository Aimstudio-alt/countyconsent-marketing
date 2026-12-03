import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { resend, FROM_EMAIL, ADMIN_EMAIL } from '@/lib/resend'
import { MONTHLY_PRICE, ACCOUNT_TYPE_LABEL } from '@/lib/pricing'
import { createSignupCheckout } from '@/lib/checkout'
import { confirmationEmail, confirmationUrl } from '@/lib/signup-confirmation'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      accountType,
      countyUnionName,
      governingBody,
      secretaryName,
      email,
      phone,
      parentCountyName,
      password,
      paymentMethod,
    } = body

    // 'card' (default) → Stripe checkout, as before.
    // 'invoice' → create the same pending account but bill manually; no Stripe.
    const isInvoice = paymentMethod === 'invoice'

    if (!countyUnionName || !governingBody || !secretaryName || !email || !phone || !password) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
    }
    if (password.length < 10) {
      return NextResponse.json({ error: 'Password must be at least 10 characters.' }, { status: 400 })
    }

    // Annual billing has been retired — every signup is monthly. The price is
    // determined by account type (see getPriceId), not by plan.
    const plan = 'monthly' as const

    const resolvedAccountType: 'county_union' | 'golf_club' =
      accountType === 'golf_club' ? 'golf_club' : 'county_union'

    const supabase = createServiceClient()

    // The address is NOT marked confirmed: generateLink("signup") creates the
    // user unconfirmed and returns a one-time confirmation token, which we
    // email below. Supabase refuses a password sign-in until it's confirmed,
    // and the app's access check refuses an unconfirmed user as well.
    const { data: authData, error: authError } = await supabase.auth.admin.generateLink({
      type: 'signup',
      email,
      password,
      options: {
        data: {
          county_union_name: countyUnionName,
          secretary_name: secretaryName,
          account_type: resolvedAccountType,
        },
      },
    })

    if (authError) {
      const msg = authError.message || ''
      console.error('[signup] auth error:', msg)
      if (
        msg.toLowerCase().includes('already registered') ||
        msg.toLowerCase().includes('already exists') ||
        msg.toLowerCase().includes('unique')
      ) {
        return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 })
      }
      return NextResponse.json({ error: `Auth error: ${msg}` }, { status: 500 })
    }

    const userId = authData.user.id
    const hashedToken = authData.properties?.hashed_token

    const { error: insertError } = await supabase.from('counties').insert({
      supabase_user_id: userId,
      county_union_name: countyUnionName,
      governing_body: governingBody,
      secretary_name: secretaryName,
      email,
      phone,
      plan,
      subscription_status: 'pending_payment',
      // Recorded so the abandoned-sign-up job can tell the two apart: card
      // sign-ups that never pay are cleaned up; invoice ones never are.
      payment_method: isInvoice ? 'invoice' : 'card',
      account_type: resolvedAccountType,
      // parent_county_id grants a county union visibility of the club's golfers
      // via affiliated-club search, so it must be set deliberately by an
      // administrator with both parties' agreement, never from a signup form.
      parent_county_id: null,
    })

    if (insertError) {
      console.error('[signup] insert error:', insertError.message)
      await supabase.auth.admin.deleteUser(userId)
      const isDuplicate = insertError.code === '23505' || insertError.message.includes('duplicate key')
      return NextResponse.json(
        { error: isDuplicate ? 'An account with this email already exists. Please sign in instead.' : `Something went wrong creating your account. Please try again or contact support.` },
        { status: isDuplicate ? 409 : 500 }
      )
    }

    // ── Confirm-your-email message (both paths) ─────────────────────────────
    const appLoginUrl = process.env.NEXT_PUBLIC_APP_LOGIN_URL || 'https://countyconsent.uk'
    if (hashedToken) {
      const { subject, html, text } = confirmationEmail({
        name: secretaryName,
        orgName: countyUnionName,
        url: confirmationUrl(appLoginUrl, hashedToken),
        invoice: isInvoice,
      })
      try {
        await resend.emails.send({ from: FROM_EMAIL, to: email, subject, html, text })
      } catch (mailErr) {
        // The account exists; without this email the person can't confirm.
        // Logged so support can resend it.
        console.error('[signup] confirmation email failed:', mailErr instanceof Error ? mailErr.message : String(mailErr), { userId })
      }
    } else {
      console.error('[signup] generateLink returned no confirmation token', { userId })
    }

    // ── Invoice path ────────────────────────────────────────────────────────
    // The account now exists in the same pre-payment state a card signup has:
    // counties row with subscription_status 'pending_payment' and no Stripe
    // objects. No Stripe session is created. The app's access check
    // (my_access_level() / lib/billing-access.ts in the app repo) gives a
    // pending_payment county NO dashboard access until an administrator sets
    // it to 'active' once the invoice is paid, and the address must be
    // confirmed too. Notify admin so an invoice can be raised in FreeAgent.
    if (isInvoice) {
      const price = MONTHLY_PRICE[resolvedAccountType]
      const typeLabel = ACCOUNT_TYPE_LABEL[resolvedAccountType]
      try {
        await resend.emails.send({
          from: FROM_EMAIL,
          to: ADMIN_EMAIL,
          subject: `New INVOICE signup: ${countyUnionName} (${typeLabel}) — ${price}/month`,
          html: `
            <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto; color: #131313;">
              <h2 style="margin: 0 0 12px;">New invoice signup</h2>
              <p style="color: #3d3b36; margin: 0 0 16px;">
                A new account has signed up and requested to be invoiced. Raise an invoice in
                FreeAgent, then activate the account once payment is received.
              </p>
              <ul style="color: #131313; line-height: 1.7;">
                <li><strong>Organisation:</strong> ${countyUnionName}</li>
                <li><strong>Account type:</strong> ${typeLabel}</li>
                <li><strong>Price:</strong> ${price}/month</li>
                <li><strong>Contact email:</strong> ${email}</li>
                <li><strong>Phone:</strong> ${phone}</li>
                <li><strong>Governing body:</strong> ${governingBody}</li>
                ${resolvedAccountType === 'golf_club' && parentCountyName ? `<li><strong>County union:</strong> ${parentCountyName}</li>` : ''}
              </ul>
              <p style="color: #6c6960; font-size: 13px; margin-top: 16px;">
                The account is created with subscription_status = 'pending_payment' and has no
                dashboard access until you set it to active (and the person has confirmed their email).
              </p>
            </div>
          `,
        })
      } catch (emailErr) {
        // The account is already created; surface the failure so it can be retried
        // and the admin still finds out (the row exists either way).
        console.error('[signup] invoice notification email failed:', emailErr instanceof Error ? emailErr.message : String(emailErr))
      }

      return NextResponse.json({ invoiced: true })
    }

    // ── Card path (Stripe checkout) ───────────────────────────────────────────
    // Payment can happen before the email is confirmed; access needs both.
    const session = await createSignupCheckout({
      supabaseUserId: userId,
      email,
      accountType: resolvedAccountType,
      countyUnionName,
      governingBody,
      secretaryName,
      phone,
      parentCountyName,
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    console.error('[signup] unexpected error:', msg)
    return NextResponse.json({ error: `Unexpected error: ${msg}` }, { status: 500 })
  }
}
