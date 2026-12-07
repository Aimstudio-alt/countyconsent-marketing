import AnimatedShield from './graphics/AnimatedShield'
import AuditMockup from './AuditMockup'

// The ICO's right of access guidance: a subject access request must be
// answered within one month (UK GDPR Article 12(3)).
export const ICO_RIGHT_OF_ACCESS_URL =
  'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/right-of-access/'

const points: { text: string; source?: { href: string; label: string } }[] = [
  { text: 'Built around good safeguarding practice for junior golf' },
  { text: 'Full audit exports for ICO requests' },
  { text: 'Subject Access Request support built in' },
  {
    text: 'Respond to any data request within the one-month legal requirement',
    source: { href: ICO_RIGHT_OF_ACCESS_URL, label: 'Source: ICO, Right of access' },
  },
]

export default function Compliance() {
  return (
    <section className="section">
      <div className="container-cc">

        {/* Pull quote at top */}
        <div className="text-center mb-12 md:mb-16">
          <div className="eyebrow mb-5">
            Built for compliance
          </div>
          <h2 className="heading-lg mb-8">
            Compliance doesn&apos;t have to<br className="hidden md:block" /> be complicated
          </h2>

          {/* Callout block */}
          <div className="max-w-2xl mx-auto rounded-xl p-6 md:p-7 border border-line border-l-4 border-l-ink bg-warm text-left">
            <p className="font-display text-lg md:text-xl font-semibold italic leading-snug text-text mb-2">
              &ldquo;We built CountyConsent because golf organisations were doing their best with paper, and their best wasn&apos;t enough to protect them.&rdquo;
            </p>
            <p className="text-sm font-medium text-muted">
              Built in partnership with Durham County Golf Union
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
          {/* Left */}
          <div className="flex flex-col gap-8 min-w-0">
            <AnimatedShield />
            <div className="card p-6 md:p-7">
              <ul className="space-y-3.5">
                {points.map((p, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-ink text-on-ink">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-body font-medium text-[15px]">
                      {p.text}
                      {p.source && (
                        <>
                          {' '}
                          <a
                            href={p.source.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="whitespace-nowrap text-[13px] font-normal text-muted underline underline-offset-2 hover:text-ink"
                          >
                            ({p.source.label})
                          </a>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-6 min-w-0">
            <AuditMockup />
            <div className="card-warm p-7 text-center">
              <div className="font-display tabular-nums text-5xl font-semibold text-ink mb-2 leading-none">1</div>
              <div className="text-text font-semibold text-lg mb-1">month legal deadline</div>
              <div className="text-muted text-sm">to respond to any Subject Access Request</div>
              <div className="mt-5 pt-5 border-t border-line">
                <p className="text-body text-sm">CountyConsent generates a ready-to-send response in seconds.</p>
              </div>
            </div>
            <a href="#demo" className="btn btn-primary btn-lg w-full whitespace-normal text-center leading-snug">
              Talk to us about your organisation
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
