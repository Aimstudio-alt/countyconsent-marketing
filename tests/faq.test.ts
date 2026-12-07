// Run: npm test
// The FAQ and its FAQPage JSON-LD come from one array (lib/faqs.ts), and the
// copy follows the content rules.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'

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

test('hosting wording: Data stored in the EU (Ireland); no "UK and EU", no "GDPR compliant"', () => {
  const root = new URL('../', import.meta.url)
  const hits: string[] = []
  const walk = (rel: string) => {
    for (const name of readdirSync(new URL(rel, root))) {
      const p = `${rel}${name}`
      if (statSync(new URL(p, root)).isDirectory()) walk(`${p}/`)
      else if (/\.(tsx?|md)$/.test(name)) {
        const src = readFileSync(new URL(p, root), 'utf8')
        if (/UK and EU|UK & EU|stored in the UK|GDPR[- ]?compliant|lhr1/i.test(src)) hits.push(p)
      }
    }
  }
  for (const dir of ['app/', 'components/', 'lib/']) walk(dir)
  assert.deepEqual(hits, [])
  assert.ok(faqs.some((f) => f.a.startsWith('Your data is stored in the EU (Ireland).')))
  const dpa = readFileSync(new URL('app/legal/_content/data-processing-agreement.md', root), 'utf8')
  assert.match(dpa, /\| Vercel \| Application hosting \| Ireland \(Dublin, dub1\), with global edge delivery \|/)
  assert.deepEqual(JSON.parse(readFileSync(new URL('vercel.json', root), 'utf8')).regions, ['dub1'])
})
