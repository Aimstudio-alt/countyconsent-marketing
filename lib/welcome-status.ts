// What the /welcome page (Stripe Checkout's success_url) may say. It used to
// say "Your subscription is now active" to anyone who opened it. Now it says
// so only when Stripe says the checkout session is complete and paid.
// Pure: app/welcome/page.tsx looks the session up and passes it in.

export type WelcomeState = 'active' | 'processing' | 'unknown'

/** The Checkout Session fields that matter (Stripe.Checkout.Session). */
export type SessionLike = {
  status?: string | null
  payment_status?: string | null
}

/** A Checkout Session id as Stripe issues them; anything else is never looked up. */
export function isCheckoutSessionId(v: unknown): v is string {
  return typeof v === 'string' && /^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(v)
}

export function welcomeState(session: SessionLike | null): WelcomeState {
  if (!session) return 'unknown'
  if (session.status !== 'complete') return 'unknown'
  if (session.payment_status === 'paid' || session.payment_status === 'no_payment_required') return 'active'
  // Complete but not yet paid (e.g. a slower payment method still clearing).
  return 'processing'
}

export const WELCOME_COPY: Record<WelcomeState, { heading: string; lede: string }> = {
  active: {
    heading: "You're all set.",
    lede: 'Welcome to CountyConsent. Your subscription is now active.',
  },
  processing: {
    heading: 'Payment received.',
    lede: "Welcome to CountyConsent. Your payment is still going through. We'll email you as soon as your account is active.",
  },
  unknown: {
    heading: 'Thanks for signing up.',
    lede: 'Welcome to CountyConsent. Check your email to confirm your address. Your dashboard opens once your payment has gone through.',
  },
}
