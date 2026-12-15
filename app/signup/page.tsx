'use client'

import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { MONTHLY_PRICE } from '@/lib/pricing'
import { Brand } from '@/components/Brand'

const GOVERNING_BODIES = [
  'England Golf',
  'Scotland Golf',
  'Wales Golf',
  'Golf Ireland',
]

type AccountType = 'county_union' | 'golf_club'

function SignupForm() {
  // Annual billing retired — every signup is monthly. The price is set by
  // account type at checkout (server-side), not by a plan query param.
  const plan = 'monthly' as const

  // ?type=golf_club (from the Golf Club pricing card) preselects Golf Club;
  // anything else keeps the County Union default.
  const searchParams = useSearchParams()
  const [accountType, setAccountType] = useState<AccountType>(
    searchParams.get('type') === 'golf_club' ? 'golf_club' : 'county_union',
  )

  const [form, setForm] = useState({
    organisationName: '',
    governingBody: '',
    contactName: '',
    email: '',
    phone: '',
    password: '',
    passwordConfirm: '',
  })
  const [loadingMethod, setLoadingMethod] = useState<null | 'card' | 'invoice'>(null)
  const [error, setError] = useState('')
  const [invoiceRequested, setInvoiceRequested] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    // Both buttons are type="submit"; the submitter's value tells us which path.
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const method: 'card' | 'invoice' = submitter?.value === 'invoice' ? 'invoice' : 'card'

    if (form.password !== form.passwordConfirm) {
      setError('Passwords do not match.')
      return
    }
    if (form.password.length < 10) {
      setError('Password must be at least 10 characters.')
      return
    }
    setLoadingMethod(method)
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountType,
          countyUnionName: form.organisationName,
          governingBody: form.governingBody,
          secretaryName: form.contactName,
          email: form.email,
          phone: form.phone,
          password: form.password,
          plan,
          paymentMethod: method,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please try again.')
        return
      }
      if (data.url) {
        window.location.href = data.url
        return
      }
      if (data.invoiced) {
        setInvoiceRequested(true)
        return
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoadingMethod(null)
    }
  }

  const inputClass = 'input'

  return (
    <div className="min-h-screen flex flex-col bg-warm">
      {/* Header */}
      <header className="bg-white border-b border-line">
        <div className="container-cc h-16 flex items-center">
          <Link href="/" className="flex items-center">
            <Brand size={32} />
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 sm:py-16">
        <div className="w-full max-w-lg">

          {invoiceRequested ? (
            <div className="card rounded-2xl p-6 sm:p-8 text-center">
              <div
                className="w-14 h-14 rounded-xl mx-auto mb-5 flex items-center justify-center bg-ink"
              >
                <svg className="w-7 h-7 text-on-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight mb-3 text-text">
                Invoice request received
              </h1>
              <p className="text-body text-sm leading-relaxed mb-3">
                Thanks, we&apos;ve received your request and will email an invoice to{' '}
                <strong>{form.email}</strong>.
              </p>
              <p className="text-body text-sm leading-relaxed">
                Your account has been created but isn&apos;t active yet. Please confirm your email
                address using the link we&apos;ve just sent you. Access to your dashboard begins once
                you&apos;ve confirmed it and we&apos;ve received payment.
              </p>
              <Link href="/" className="link inline-flex items-center min-h-[44px] mt-4 text-sm font-semibold">
                ← Back to home
              </Link>
            </div>
          ) : (
          <>
          {/* Plan badge */}
          <div className="text-center mb-8">
            <div
              className="pill text-sm px-4 py-2 mb-4"
            >
              {accountType === 'golf_club'
                ? `✓ Golf Club, ${MONTHLY_PRICE.golf_club}/month`
                : accountType === 'county_union'
                ? `✓ County Union, ${MONTHLY_PRICE.county_union}/month`
                : '✓ Monthly plan'}
            </div>
            <h1 className="heading-lg text-3xl md:text-4xl mb-2">
              Create your account
            </h1>
            <p className="text-muted text-sm">
              No setup fees · Cancel anytime
            </p>
          </div>

          <form
            method="post"
            onSubmit={handleSubmit}
            className="card rounded-2xl p-5 sm:p-8 space-y-5"
          >
            {error && (
              <div className="rounded-lg p-4 text-sm font-medium bg-danger-bg text-danger border border-danger-line">
                {error}
              </div>
            )}

            {/* Account type selector */}
            <div>
              <label className="label">
                Account type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {([
                  { value: 'county_union', label: 'County Union', desc: 'Manage member clubs & county events' },
                  { value: 'golf_club', label: 'Golf Club', desc: 'Manage junior consent for your club' },
                ] as { value: AccountType; label: string; desc: string }[]).map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setAccountType(opt.value)
                      setForm(prev => ({ ...prev, parentCountyId: '' }))
                    }}
                    className={`text-left px-4 py-3.5 rounded-lg border transition-colors ${
                      accountType === opt.value
                        ? 'border-ink bg-warm ring-1 ring-ink'
                        : 'border-line-strong bg-white hover:bg-warm'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          accountType === opt.value
                            ? 'border-ink bg-ink'
                            : 'border-line-strong bg-white'
                        }`}
                      >
                        {accountType === opt.value && (
                          <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </div>
                      <span className="text-sm font-semibold text-text">{opt.label}</span>
                    </div>
                    <p className="text-xs text-muted ml-6 leading-snug">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Organisation name */}
            <div>
              <label className="label" htmlFor="organisationName">
                {accountType === 'golf_club' ? 'Golf club name' : 'County union name'}
              </label>
              <input
                id="organisationName"
                name="organisationName"
                type="text"
                required
                placeholder={
                  accountType === 'golf_club'
                    ? 'e.g. Ashgrove Golf Club'
                    : 'e.g. Westshire County Golf Union'
                }
                value={form.organisationName}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Governing body */}
            <div>
              <label className="label" htmlFor="governingBody">
                Governing body
              </label>
              <select
                id="governingBody"
                name="governingBody"
                required
                value={form.governingBody}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select governing body</option>
                {GOVERNING_BODIES.map(gb => (
                  <option key={gb} value={gb}>{gb}</option>
                ))}
              </select>
            </div>

            {/* Contact name */}
            <div>
              <label className="label" htmlFor="contactName">
                {accountType === 'golf_club' ? 'Club secretary full name' : 'County secretary full name'}
              </label>
              <input
                id="contactName"
                name="contactName"
                type="text"
                required
                placeholder="e.g. Jane Smith"
                value={form.contactName}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label className="label" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder={
                  accountType === 'golf_club' ? 'secretary@myclubgolf.org' : 'jane@mycountyunion.org'
                }
                value={form.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="label" htmlFor="phone">
                Phone number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="e.g. 07700 900000"
                value={form.phone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Passwords */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4">
              <div>
                <label className="label" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={10}
                  placeholder="Min. 10 characters"
                  value={form.password}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="label" htmlFor="passwordConfirm">
                  Confirm password
                </label>
                <input
                  id="passwordConfirm"
                  name="passwordConfirm"
                  type="password"
                  required
                  minLength={10}
                  placeholder="Repeat password"
                  value={form.passwordConfirm}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <button
              type="submit"
              value="card"
              disabled={loadingMethod !== null}
              className="btn btn-primary btn-lg w-full"
            >
              {loadingMethod === 'card' ? 'Creating account…' : 'Continue to payment →'}
            </button>

            {/* Invoice alternative */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-line" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-muted">or</span>
              </div>
            </div>

            <button
              type="submit"
              value="invoice"
              disabled={loadingMethod !== null}
              className="btn btn-secondary w-full"
            >
              {loadingMethod === 'invoice' ? 'Submitting request…' : 'Request an invoice instead'}
            </button>
            <p className="text-center text-xs text-muted leading-relaxed">
              Pay by invoice (BACS). Your account is created now but stays inactive. Access
              begins once payment is received.
            </p>

            <p className="text-center text-xs text-muted leading-relaxed">
              By creating an account you agree to our terms of service and privacy policy.
            </p>
          </form>

          <p className="text-center text-sm text-muted mt-6">
            Already have an account?{' '}
            <a
              href="https://countyconsent.uk/login"
              className="link font-semibold underline"
            >
              Sign in
            </a>
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {['Data stored in the EU (Ireland)', 'Cancel anytime'].map(item => (
              <div key={item} className="flex items-center gap-1.5 text-xs text-muted">
                <svg
                  className="w-3.5 h-3.5 flex-shrink-0 text-ink"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {item}
              </div>
            ))}
          </div>
          </>
          )}
        </div>
      </main>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense>
      <SignupForm />
    </Suspense>
  )
}
