const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path d="M12 3L4.5 6v5.5c0 4.5 3.2 8.6 7.5 9.5 4.3-.9 7.5-5 7.5-9.5V6L12 3z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Secure digital consent forms',
    description: 'Every parent gets a unique, tamper-evident link. No account needed. Complete on any device in under 3 minutes.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke="currentColor" strokeWidth="1.75" />
        <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
    title: 'Medical alerts',
    description: 'Critical health information, including allergies, conditions and medication, is instantly visible to staff exactly when needed.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" strokeWidth="1.75" />
        <path d="M9 8h6M9 12h6M9 16h3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
    title: 'Full audit trail',
    description: 'Every action logged, timestamped and exportable. Know exactly who consented, when, and from which device.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <rect x="5" y="10.5" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.75" />
        <path d="M8.5 10.5V7.5a3.5 3.5 0 017 0v3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M12 14.5v2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
    title: 'Data protection',
    description: 'Data stored in the EU (Ireland), ICO-ready reporting, and full special category data handling, built to the standard from day one.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.75" />
        <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Consent expiry tracking',
    description: 'The dashboard flags consent that expires within the next 30 days, so you can renew it before a trip.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <circle cx="9" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.75" />
        <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M16 6.5a3 3 0 010 5.5M18 14.5c1.5.7 2.5 2.3 2.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
    title: 'Role-based access',
    description: 'Staff see only what they need. Medical data is protected, accessible only to those who need it on the day.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="1.75" />
        <path d="M15 15l5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
    title: 'Junior golfer register',
    description: 'Every junior in one place, with name, club, age, consent status and medical flags visible at a glance. No trip needed to see it.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.75" />
        <path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M12 12.5v4M10 14.5h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
    title: '18th-birthday review alerts',
    description: 'Automatic alerts when a junior turns 18, with a guided workflow to review and update their record, supporting your data accuracy and storage-limitation obligations.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.75" />
        <path d="M7 13.5l3-3 2.5 2.5L17 8.5M9 20.5h6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Live dashboard',
    description: 'The dashboard refreshes automatically as consent forms arrive, so no manual refresh is needed during the busy run-up to a trip.',
  },
]

export default function Features() {
  return (
    <section id="features" className="section-alt">
      <div className="container-cc">
        <div className="text-center mb-12 md:mb-16">
          <div className="eyebrow mb-5">
            Features
          </div>
          <h2 className="heading-lg mb-5">
            Everything your organisation needs,<br className="hidden md:block" />nothing it doesn&apos;t
          </h2>
          <p className="lede max-w-2xl mx-auto">
            Purpose-built for junior golf. No generic safeguarding software shoehorned to fit. Designed for exactly this use case.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {features.map((f) => (
            <div key={f.title} className="card p-6 transition-shadow duration-200 hover:shadow-raise">
              <div className="icon-tile mb-4">{f.icon}</div>
              <h3 className="font-semibold text-text mb-2 text-base">{f.title}</h3>
              <p className="text-muted text-[15px] leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
