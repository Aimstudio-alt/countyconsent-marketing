// Run: npm test
// The FAQ and its FAQPage JSON-LD come from one array (lib/faqs.ts), and the
// copy follows the content rules.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { faqs, faqJsonLd } from '../lib/faqs.ts'

const EM_DASH = String.fromCharCode(0x2014)

test('21 questions, the original 8 first and unchanged in order', () => {
  assert.equal(faqs.length, 21)
  assert.equal(faqs[0].q, 'Is there a setup fee?')
  assert.equal(faqs[7].q, 'Can I see the platform before signing up?')
  assert.equal(new Set(faqs.map((f) => f.q)).size, 21, 'no duplicate questions')
})

test('JSON-LD matches the visible FAQ exactly', () => {
  const ld = faqJsonLd()
  assert.equal(ld['@context'], 'https://schema.org')
  assert.equal(ld['@type'], 'FAQPage')
  assert.equal(ld.mainEntity.length, faqs.length)
  ld.mainEntity.forEach((e, i) => {
    assert.equal(e['@type'], 'Question')
    assert.equal(e.name, faqs[i].q)
    assert.equal(e.acceptedAnswer['@type'], 'Answer')
    assert.equal(e.acceptedAnswer.text, faqs[i].a)
  })
  assert.doesNotThrow(() => JSON.parse(JSON.stringify(ld)))
})

test('copy rules: no em dashes, no AI, no banned claims, nothing left to confirm', () => {
  for (const { q, a } of faqs) {
    const text = `${q} ${a}`
    assert.ok(!text.includes(EM_DASH), q)
    assert.doesNotMatch(text, /\bAI\b/, q)
    assert.doesNotMatch(text, /\bthe only\b/i, q)
    assert.doesNotMatch(text, /England Golf (approved|aligned|endorsed)/i, q)
    assert.doesNotMatch(text, /GDPR compliant/i, q)
    assert.doesNotMatch(text, /TO CONFIRM/, q)
  }
})

test('answers are server-rendered, not hidden behind client-side state', () => {
  const src = readFileSync(new URL('../components/FAQ.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(src, /'use client'/)
  assert.match(src, /<details/)
  const home = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8')
  assert.match(home, /application\/ld\+json/)
  assert.match(home, /faqJsonLd\(\)/)
})
