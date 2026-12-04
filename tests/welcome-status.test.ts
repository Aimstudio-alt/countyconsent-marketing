// Run: npm test   (Node's built-in runner; .ts is type-stripped by Node 24)
// The /welcome page says "now active" only when Stripe says the checkout
// session is complete and paid (lib/welcome-status.ts).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { WELCOME_COPY, isCheckoutSessionId, welcomeState } from '../lib/welcome-status.ts'

test('active only for a complete, paid session', () => {
  assert.equal(welcomeState({ status: 'complete', payment_status: 'paid' }), 'active')
  assert.equal(welcomeState({ status: 'complete', payment_status: 'no_payment_required' }), 'active')
})

test('complete but unpaid: processing, never active', () => {
  assert.equal(welcomeState({ status: 'complete', payment_status: 'unpaid' }), 'processing')
})

test('no session, an open or expired one: unknown, never active', () => {
  assert.equal(welcomeState(null), 'unknown')
  assert.equal(welcomeState({ status: 'open', payment_status: 'unpaid' }), 'unknown')
  assert.equal(welcomeState({ status: 'expired', payment_status: 'unpaid' }), 'unknown')
  assert.equal(welcomeState({ status: 'open', payment_status: 'paid' }), 'unknown')
})

test('only "active" says the subscription is active', () => {
  assert.match(WELCOME_COPY.active.lede, /now active/)
  assert.doesNotMatch(WELCOME_COPY.processing.lede, /is now active/)
  assert.doesNotMatch(WELCOME_COPY.unknown.lede, /active/)
})

test('only real-looking session ids are looked up', () => {
  assert.equal(isCheckoutSessionId('cs_live_a1B2c3D4e5F6g7H8'), true)
  assert.equal(isCheckoutSessionId('cs_test_a1B2c3D4e5F6g7H8'), true)
  for (const bad of [undefined, '', 'abc', 'cs_live_', 'cs_live_../x', ['cs_live_a1B2c3D4e5F6g7H8'], 'pi_live_a1B2c3D4e5F6']) {
    assert.equal(isCheckoutSessionId(bad), false, String(bad))
  }
})

test('no em dashes on the welcome page', () => {
  const page = readFileSync(new URL('../app/welcome/page.tsx', import.meta.url), 'utf8')
  const copy = readFileSync(new URL('../lib/welcome-status.ts', import.meta.url), 'utf8')
  for (const s of [page, copy]) assert.ok(!s.includes(String.fromCharCode(0x2014)))
})

test('the page no longer says "now active" unconditionally', () => {
  const page = readFileSync(new URL('../app/welcome/page.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(page, /Your subscription is now active/)
  assert.match(page, /welcomeState\(await lookUpSession\(session_id\)\)/)
})
