'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function DemoForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const form = e.currentTarget
    const data = {
      firstName: (form.elements.namedItem('firstName') as HTMLInputElement).value,
      lastName: (form.elements.namedItem('lastName') as HTMLInputElement).value,
      organisation: (form.elements.namedItem('organisation') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
    }

    try {
      const res = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const json = await res.json()
        throw new Error(json.error || 'Something went wrong')
      }

      router.push('/thank-you')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <section id="demo" className="section-alt">
      <div className="container-cc">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
          <div className="md:pt-4 min-w-0">
            <div className="eyebrow mb-5">
              Request a demo
            </div>
            <h2 className="heading-lg mb-5">
              See CountyConsent in action
            </h2>
            <p className="lede mb-8">
              We&apos;ll show you exactly how CountyConsent works for your organisation, and answer any questions you have about safeguarding, data compliance, or implementation.
            </p>

            <ul className="space-y-3">
              {[
                'A personalised walkthrough of the platform',
                'How it maps to your current safeguarding workflow',
                'What a good safeguarding setup looks like',
                'Pricing and getting started',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-body">
                  <svg className="w-4 h-4 text-ink flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-5 sm:p-8 min-w-0">
            <form method="post" onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="label">
                    First name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    autoComplete="given-name"
                    className="input"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="label">
                    Last name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    autoComplete="family-name"
                    className="input"
                    placeholder="Smith"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="organisation" className="label">
                  Organisation name
                </label>
                <input
                  id="organisation"
                  name="organisation"
                  type="text"
                  required
                  className="input"
                  placeholder="e.g. Westshire County Golf Union or Ashgrove Golf Club"
                />
              </div>

              <div>
                <label htmlFor="email" className="label">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="input"
                  placeholder="john@countyunion.co.uk"
                />
              </div>

              <div>
                <label htmlFor="phone" className="label">
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="input"
                  placeholder="07700 900000"
                />
              </div>

              {error && (
                <p className="text-danger text-sm bg-danger-bg border border-danger-line rounded-lg px-4 py-2.5">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-lg w-full"
              >
                {loading ? 'Sending...' : 'Request my demo'}
              </button>

              <p className="text-xs text-muted text-center">
                We&apos;ll be in touch within one working day. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
