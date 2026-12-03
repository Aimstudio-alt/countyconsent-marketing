const risks = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path d="M12 9v4M12 16.5h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M10.3 4.2L2.9 17a2 2 0 001.7 3h14.8a2 2 0 001.7-3L13.7 4.2a2 2 0 00-3.4 0z"
          stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      </svg>
    ),
    headline: 'Medical emergency on a trip',
    text: 'What if a young golfer has a medical emergency and the consent form — with their allergy information and GP number — is back at the office?',
    tag: 'Real risk',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <rect x="4" y="3" width="14" height="18" rx="2" stroke="currentColor" strokeWidth="1.75" />
        <path d="M8 8h6M8 12h6M8 16h3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
    headline: 'No audit trail to prove consent',
    text: 'What if a parent disputes they ever gave consent — and you have no digital record, no timestamp, and no signature to prove they did?',
    tag: 'Legal risk',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path d="M12 3L4.5 6v5.5c0 4.5 3.2 8.6 7.5 9.5 4.3-.9 7.5-5 7.5-9.5V6L12 3z"
          stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    headline: 'ICO investigation readiness',
    text: 'What if the ICO asks to see your data handling records and you\'re running on paper forms, shared email threads and spreadsheets?',
    tag: 'Compliance risk',
  },
]

export default function Problem() {
  return (
    <section className="section">
      <div className="container-cc">

        <div className="text-center mb-12 md:mb-16">
          <div className="eyebrow mb-5">
            The problem
          </div>
          <h2 className="heading-lg mb-5">
            The risks golf organisations face{' '}
            <br className="hidden md:block" />
            on every junior golf trip
          </h2>
          <p className="lede max-w-2xl mx-auto">
            Taking juniors away is one of the best parts of golf. But the paperwork behind it carries risks most clubs and unions haven&apos;t fully considered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {risks.map((r) => (
            <div key={r.headline} className="card p-6 md:p-7 flex flex-col gap-5 transition-shadow duration-200 hover:shadow-raise">
              <span className="icon-tile">{r.icon}</span>
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-semibold text-text text-lg leading-snug min-w-0">{r.headline}</h3>
                  <span className="pill flex-shrink-0">{r.tag}</span>
                </div>
                <p className="text-body text-[15px] leading-relaxed">&ldquo;{r.text}&rdquo;</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
