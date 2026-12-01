// Create CountyConsent's Stripe Customer Portal configuration, once.
//
//   STRIPE_SECRET_KEY=sk_live_... node scripts/create-portal-config.mjs           # dry run: shows what it would do
//   STRIPE_SECRET_KEY=sk_live_... node scripts/create-portal-config.mjs --create  # creates it
//
// Idempotent: if a configuration with metadata.app = "countyconsent-billing"
// already exists it prints that id and creates nothing. Prints only the
// configuration id, never the key. Put the id in Vercel as
// STRIPE_PORTAL_CONFIG_ID (countyconsent-marketing, Production + Preview).
//
// The settings mirror lib/portal-config.ts (kept in step by
// tests/portal-config.test.ts). Created in live Stripe on 2026-12-03 as
// bpc_1UhxixDAZVfNpWto2DPG3jPV.
import Stripe from 'stripe'

const APP = 'countyconsent-billing'
const CONFIG = {
  business_profile: {
    headline: 'CountyConsent billing',
    privacy_policy_url: 'https://countyconsent.co.uk/privacy',
    terms_of_service_url: 'https://countyconsent.co.uk/terms',
  },
  default_return_url: 'https://countyconsent.uk/dashboard',
  features: {
    payment_method_update: { enabled: true },
    invoice_history: { enabled: true },
    subscription_cancel: {
      enabled: true,
      mode: 'at_period_end',
      proration_behavior: 'none',
      // Stripe requires the list even with the survey off (an empty list is
      // dropped and refused). Same list as ReferenceSentinel's; not shown.
      cancellation_reason: { enabled: false, options: ['too_expensive', 'missing_features', 'switched_service', 'unused', 'other'] },
    },
    customer_update: { enabled: false },
    subscription_update: { enabled: false },
  },
  login_page: { enabled: false },
  metadata: { app: APP, version: '1' },
}

const key = process.env.STRIPE_SECRET_KEY
if (!key) {
  console.error('Set STRIPE_SECRET_KEY (live) first.')
  process.exit(1)
}
if (!key.startsWith('sk_live_') && !process.argv.includes('--allow-test')) {
  console.error('STRIPE_SECRET_KEY is not a live key. Pass --allow-test to run against test mode.')
  process.exit(1)
}

const stripe = new Stripe(key)

// Already there?
for await (const c of stripe.billingPortal.configurations.list({ limit: 100 })) {
  if (c.metadata?.app === APP) {
    console.log(`Already exists: ${c.id} (active: ${c.active}). Nothing created.`)
    console.log(`STRIPE_PORTAL_CONFIG_ID=${c.id}`)
    process.exit(0)
  }
}

if (!process.argv.includes('--create')) {
  console.log('Dry run. Would create this portal configuration:')
  console.log(JSON.stringify(CONFIG, null, 2))
  console.log('Re-run with --create to create it.')
  process.exit(0)
}

const created = await stripe.billingPortal.configurations.create(CONFIG)
console.log(`Created ${created.id} (livemode: ${created.livemode}).`)
console.log(`STRIPE_PORTAL_CONFIG_ID=${created.id}`)
