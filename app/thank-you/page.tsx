import Link from 'next/link'

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-warm flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="max-w-lg w-full text-center">
        <div className="w-16 h-16 rounded-full bg-ink flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-on-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="heading-lg text-3xl md:text-4xl mb-4">
          Your demo is booked
        </h1>
        <p className="lede mb-8">
          We&apos;ve confirmed your booking. We look forward to speaking with you.
        </p>

        <div className="card rounded-2xl p-6 text-left mb-8">
          <h2 className="font-semibold text-text mb-3">What happens next</h2>
          <ul className="space-y-2.5">
            {[
              'You\'ll receive a video call link before your session',
              'We\'ll walk you through the platform live, tailored to county golf',
              'Bring any questions about safeguarding, compliance, or getting started',
              'No obligation — just a genuinely helpful conversation',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-body">
                <svg className="w-4 h-4 text-ink flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Link
          href="/"
          className="btn btn-primary"
        >
          Back to CountyConsent
        </Link>
      </div>
    </div>
  )
}
