import Stripe from 'stripe'

// Shared by /api/signup (first checkout) and /api/billing-link (finishing an
// unpaid or abandoned sign-up later).

export function getStripeClient() {
  // Default to TEST mode — live billing requires an explicit STRIPE_MODE=live
  // opt-in so a fresh deploy can never take a real payment before env vars are
  // set and tested.
  const isTest = process.env.STRIPE_MODE !== 'live'
  const key = isTest ? process.env.TEST_STRIPE_SECRET_KEY! : process.env.STRIPE_SECRET_KEY!
  return { stripe: new Stripe(key), isTest }
}

// Monthly price is forked by account type:
//   golf_club    → £99/month   (STRIPE_CLUB_PRICE_ID)
//   county_union → £199/month  (STRIPE_COUNTY_PRICE_ID)
// Live vs test price IDs are selected by STRIPE_MODE. Annual billing has been
// retired — there is a single monthly price per account type.
export function getPriceId(accountType: 'county_union' | 'golf_club', isTest: boolean) {
  if (accountType === 'golf_club') {
    return isTest ? process.env.TEST_STRIPE_CLUB_PRICE_ID! : process.env.STRIPE_CLUB_PRICE_ID!
  }
  return isTest ? process.env.TEST_STRIPE_COUNTY_PRICE_ID! : process.env.STRIPE_COUNTY_PRICE_ID!
}

export type CheckoutDetails = {
  supabaseUserId: string
  email: string
  accountType: 'county_union' | 'golf_club'
  countyUnionName: string
  governingBody: string
  secretaryName: string
  phone: string
  parentCountyName?: string | null
}

/** A subscription Checkout session for a CountyConsent sign-up. */
export async function createSignupCheckout(d: CheckoutDetails) {
  const { stripe, isTest } = getStripeClient()
  const plan = 'monthly' as const
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://countyconsent.co.uk'
  return stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    customer_email: d.email,
    line_items: [{ price: getPriceId(d.accountType, isTest), quantity: 1 }],
    metadata: {
      supabase_user_id: d.supabaseUserId,
      plan,
      account_type: d.accountType,
    },
    subscription_data: {
      metadata: {
        supabase_user_id: d.supabaseUserId,
        county_union_name: d.countyUnionName,
        governing_body: d.governingBody,
        secretary_name: d.secretaryName,
        phone: d.phone,
        plan,
        account_type: d.accountType,
        ...(d.accountType === 'golf_club' && d.parentCountyName ? { parent_county_name: d.parentCountyName } : {}),
      },
    },
    success_url: `${siteUrl}/welcome?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/signup?plan=${plan}`,
    allow_promotion_codes: true,
  })
}
