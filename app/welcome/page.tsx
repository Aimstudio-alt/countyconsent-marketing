import Link from 'next/link'

export default function WelcomePage() {
  const appLoginUrl = process.env.NEXT_PUBLIC_APP_LOGIN_URL || 'https://countyconsent.uk'

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-12 bg-warm">
      <div className="w-full max-w-lg text-center">

        {/* Icon */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl mx-auto mb-8 flex items-center justify-center bg-ink shadow-raise">
          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-on-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="heading-lg text-3xl md:text-4xl mb-4">
          You&apos;re all set.
        </h1>
        <p className="lede mb-10">
          Welcome to CountyConsent. Your subscription is now active.
        </p>

        {/* What happens next */}
        <div className="card rounded-2xl p-6 sm:p-8 text-left mb-8">
          <h2 className="font-semibold text-text text-base mb-5">What happens next</h2>
          <ul className="space-y-4">
            {[
              {
                step: '1',
                title: 'Confirm your email address',
                desc: 'We\'ve emailed you a link to confirm your address. Your dashboard opens as soon as you\'ve confirmed it and your payment has gone through.',
              },
              {
                step: '2',
                title: 'Add your junior members',
                desc: 'Import your junior roster — their medical information and emergency contacts are stored securely.',
              },
              {
                step: '3',
                title: 'Send consent requests',
                desc: 'Once your golfers are added, send consent requests straight from their record — to everyone at once, or to a single parent. No trip required first.',
              },
            ].map(({ step, title, desc }) => (
              <li key={step} className="flex gap-4">
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold bg-ink text-on-ink mt-0.5">
                  {step}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-text text-sm">{title}</p>
                  <p className="text-muted text-sm leading-relaxed">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <a href={appLoginUrl}
          className="btn btn-primary btn-lg w-full sm:w-auto mb-4">
          Go to your dashboard
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>

        <p className="text-sm text-muted break-words">
          Questions? Email us at{' '}
          <a href="mailto:hello@countyconsent.co.uk" className="link underline">
            hello@countyconsent.co.uk
          </a>
        </p>
      </div>
    </div>
  )
}
