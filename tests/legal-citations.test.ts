// Legal claims on the marketing site carry a source (see CLAUDE.md in
// dcgu-consent: "Legal claims in user-facing copy"). Run: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')

test('the one-month data request line links to the ICO right of access guidance', () => {
  const src = read('components/Compliance.tsx')
  assert.match(src, /'https:\/\/ico\.org\.uk\/for-organisations\/uk-gdpr-guidance-and-resources\/individual-rights\/right-of-access\/'/)
  const line = src.indexOf("text: 'Respond to any data request within the one-month legal requirement'")
  assert.ok(line > -1, 'the line is unchanged')
  assert.ok(src.indexOf('source: { href: ICO_RIGHT_OF_ACCESS_URL', line) > line, 'and carries the ICO source')
  assert.match(src, /target="_blank"\s+rel="noopener noreferrer"/)
})
