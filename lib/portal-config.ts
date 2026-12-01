// CountyConsent's own Stripe Customer Portal configuration. Modelled on
// ReferenceSentinel's (bpc_1UMNxMDAZVfNpWtoa7TBk9oq) so each product on the
// shared SentinelHQ Stripe account shows its own name, links and return URL
// instead of the account default. Created once by
// scripts/create-portal-config.mjs; its id goes in STRIPE_PORTAL_CONFIG_ID.
// Live: bpc_1UhxixDAZVfNpWto2DPG3jPV (created 2026-12-03).

export const PORTAL_CONFIG_APP = 'countyconsent-billing'

export const PORTAL_CONFIG = {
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
      // Stripe requires the list even with the survey off. Not shown.
      cancellation_reason: { enabled: false, options: ['too_expensive', 'missing_features', 'switched_service', 'unused', 'other'] },
    },
    customer_update: { enabled: false },
    subscription_update: { enabled: false },
  },
  login_page: { enabled: false },
  metadata: { app: PORTAL_CONFIG_APP, version: '1' },
} as const

/**
 * Parameters for stripe.billingPortal.sessions.create. Uses CountyConsent's
 * configuration when STRIPE_PORTAL_CONFIG_ID is set; without it Stripe falls
 * back to the account's default portal (still works, just not branded).
 */
export function portalSessionParams(customer: string, returnUrl: string, configId: string | undefined) {
  return {
    customer,
    return_url: returnUrl,
    ...(configId ? { configuration: configId } : {}),
  }
}
