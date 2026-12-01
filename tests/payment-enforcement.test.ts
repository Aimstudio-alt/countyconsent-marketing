// Run: npm test   (Node's built-in runner; .ts is type-stripped by Node 24)
import { test } from 'node:test'
import assert from 'node:assert/strict'

import { markCheckoutAbandoned } from '../lib/stripe-events.ts'
import { confirmationEmail, confirmationUrl } from '../lib/signup-confirmation.ts'

type County = { supabase_user_id: string; subscription_status: string }

/** Tiny stand-in for the Supabase client: update().eq().eq() on counties. */
function fakeSupabase(rows: County[]) {
  return {
    from(_table: 'counties') {
      return {
        update(values: { subscription_status: string }) {
          const filters: Array<[string, string]> = []
          const chain = {
            eq(col: string, val: string) {
              filters.push([col, val])
              return chain
            },
            then(resolve: (v: { error: null }) => unknown) {
              for (const r of rows) {
                if (filters.every(([c, v]) => (r as Record<string, string>)[c] === v)) Object.assign(r, values)
              }
              return Promise.resolve({ error: null }).then(resolve)
            },
          }
          return chain
        },
      }
    },
  }
}

test('checkout.session.expired marks a pending_payment county abandoned', async () => {
  const rows = [{ supabase_user_id: 'u1', subscription_status: 'pending_payment' }]
  const out = await markCheckoutAbandoned(fakeSupabase(rows), { metadata: { supabase_user_id: 'u1' } })
  assert.equal(out, 'marked')
  assert.equal(rows[0].subscription_status, 'abandoned')
})

test('an expired checkout never downgrades a county that has paid since', async () => {
  const rows = [{ supabase_user_id: 'u1', subscription_status: 'active' }]
  await markCheckoutAbandoned(fakeSupabase(rows), { metadata: { supabase_user_id: 'u1' } })
  assert.equal(rows[0].subscription_status, 'active')
})

test('an expired checkout from another product (no metadata) is ignored', async () => {
  const rows = [{ supabase_user_id: 'u1', subscription_status: 'pending_payment' }]
  const out = await markCheckoutAbandoned(fakeSupabase(rows), { metadata: {} })
  assert.equal(out, 'ignored')
  assert.equal(rows[0].subscription_status, 'pending_payment')
})

test('only the matching user is marked', async () => {
  const rows = [
    { supabase_user_id: 'u1', subscription_status: 'pending_payment' },
    { supabase_user_id: 'u2', subscription_status: 'pending_payment' },
  ]
  await markCheckoutAbandoned(fakeSupabase(rows), { metadata: { supabase_user_id: 'u2' } })
  assert.deepEqual(rows.map((r) => r.subscription_status), ['pending_payment', 'abandoned'])
})

test('the confirmation link points at the app, with the token', () => {
  const url = new URL(confirmationUrl('https://countyconsent.uk', 'abc123'))
  assert.equal(url.origin, 'https://countyconsent.uk')
  assert.equal(url.pathname, '/auth/confirm-email')
  assert.equal(url.searchParams.get('token_hash'), 'abc123')
  assert.equal(url.searchParams.get('type'), 'signup')
})

test('the confirmation email says both steps are needed and escapes names', () => {
  const card = confirmationEmail({ name: 'Sam <b>', orgName: 'Test & Co', url: 'https://countyconsent.uk/x', invoice: false })
  assert.match(card.subject, /Confirm your email address/)
  assert.match(card.text, /confirmed your address and your payment has gone through/)
  assert.ok(card.html.includes('Sam &#60;b&#62;'))
  assert.ok(card.html.includes('Test &#38; Co'))
  const invoice = confirmationEmail({ name: 'Sam', orgName: 'X', url: 'https://countyconsent.uk/x', invoice: true })
  assert.match(invoice.text, /received payment for your invoice/)
})
