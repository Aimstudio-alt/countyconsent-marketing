import HeroDashboard from './HeroDashboard'

export default function Hero() {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-surface overflow-hidden">
      <div className="relative container-cc w-full">
        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-12 items-center">

          {/* Left */}
          <div className="max-w-xl lg:max-w-none">
            <div className="eyebrow mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-ink inline-block" />
              Built for golf clubs & county unions
            </div>

            <h1 className="heading-xl mb-6 text-[2.75rem] sm:text-5xl md:text-6xl">
              One missing<br />
              consent form<br />
              <span className="text-muted">could change<br />everything.</span>
            </h1>

            <p className="text-lg font-semibold text-ink mb-3">
              Junior Golf Safeguarding, Done Right.
            </p>

            <p className="lede mb-9">
              CountyConsent is a GDPR-compliant digital consent system built specifically for golf clubs and county unions, so your staff have the right information, at the right time, every time.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-10">
              <a href="/pricing" className="btn btn-primary btn-lg">
                See pricing
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="/demo" className="btn btn-secondary btn-lg">
                Try it yourself
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </a>
              <a href="#how-it-works" className="btn btn-ghost btn-lg lg:px-3">
                See how it works
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-line">
              {[
                { icon: '✓', label: 'No setup fee' },
                { icon: '✓', label: 'Cancel anytime' },
                { icon: '✓', label: 'UK and EU data storage' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm font-medium text-body">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold bg-ink text-on-ink flex-shrink-0">{icon}</span>
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right — dashboard */}
          <div className="hidden lg:block">
            <HeroDashboard />
          </div>
        </div>

        {/* Mobile dashboard */}
        <div className="lg:hidden mt-14">
          <HeroDashboard />
        </div>
      </div>
    </section>
  )
}
