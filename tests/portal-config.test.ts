// Run: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { PORTAL_CONFIG, PORTAL_CONFIG_APP, portalSessionParams } from '../lib/portal-config.ts'

test('portal sessions use CountyConsent\'s configuration when the env var is set', () => {
  assert.deepEqual(portalSessionParams('cus_1', 'https://countyconsent.uk/dashboard', 'bpc_123'), {
    customer: 'cus_1',
    return_url: 'https://countyconsent.uk/dashboard',
    configuration: 'bpc_123',
  })
  // Without it, Stripe's account default is used (no configuration key at all).
  assert.equal('configuration' in portalSessionParams('cus_1', 'https://x', undefined), false)
})

test('the portal configuration has the agreed settings', () => {
  assert.equal(PORTAL_CONFIG.business_profile.headline, 'CountyConsent billing')
  assert.equal(PORTAL_CONFIG.business_profile.privacy_policy_url, 'https://countyconsent.co.uk/privacy')
  assert.equal(PORTAL_CONFIG.business_profile.terms_of_service_url, 'https://countyconsent.co.uk/terms')
  assert.equal(PORTAL_CONFIG.default_return_url, 'https://countyconsent.uk/dashboard')
  assert.equal(PORTAL_CONFIG.features.payment_method_update.enabled, true)
  assert.equal(PORTAL_CONFIG.features.invoice_history.enabled, true)
  assert.equal(PORTAL_CONFIG.features.subscription_cancel.enabled, true)
  assert.equal(PORTAL_CONFIG.features.subscription_cancel.mode, 'at_period_end')
  assert.equal(PORTAL_CONFIG.features.customer_update.enabled, false)
  assert.equal(PORTAL_CONFIG.metadata.app, 'countyconsent-billing')
  assert.equal(PORTAL_CONFIG_APP, 'countyconsent-billing')
})

test('the one-off script creates exactly the same configuration', () => {
  const script = readFileSync('scripts/create-portal-config.mjs', 'utf8')
  const block = script.slice(script.indexOf('const CONFIG = '), script.indexOf('\nconst key'))
  // Evaluate the script's CONFIG literal and compare it with lib/portal-config.ts.
  const scriptConfig = new Function(`const APP = '${PORTAL_CONFIG_APP}'; ${block.replace('const CONFIG = ', 'return ')}`)()
  assert.deepEqual(scriptConfig, JSON.parse(JSON.stringify(PORTAL_CONFIG)))
})

test('/privacy and /terms redirect to the legal pages the portal links to', () => {
  const cfg = readFileSync('next.config.ts', 'utf8')
  assert.ok(cfg.includes('{ source: "/privacy", destination: "/legal/privacy"'))
  assert.ok(cfg.includes('{ source: "/terms", destination: "/legal/terms"'))
})
