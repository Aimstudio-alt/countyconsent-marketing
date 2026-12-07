import Link from 'next/link'
import { MONTHLY_PRICE } from '@/lib/pricing'

const clubFeatures = [
  'Secure digital consent forms',
  'Medical alerts & emergency contacts',
  'Consent expiry tracking',
  'DBS check and safeguarding training records',
  'Full audit trail & exports',
  'Golf Genius sync',
  'GDPR & ICO-ready reporting',
  'Role-based access control',
  'Unlimited staff users',
  'Data stored in the EU (Ireland)',
  'Email & phone support',
]

const countyExtra = [
  'Search players across all your affiliated clubs',
  "Add any member club's players to county trips",
  'County-wide oversight across all feeder clubs',
]

function Check({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={`w-4 h-4 flex-shrink-0 ${className}`} style={style} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="section-alt">
      <div className="container-cc">
        <div className="text-center mb-12 md:mb-14">
          <div className="eyebrow mb-5">
            Pricing
          </div>
          <h2 className="heading-lg mb-5">
            Simple pricing for clubs and counties
          </h2>
          <p className="lede max-w-xl mx-auto">
            No setup fees. No per-user charges. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto mb-8 items-start">
          {/* Golf Club */}
          <div className="card p-7 md:p-10">
            <div className="eyebrow mb-4">Golf Club</div>
            <div className="flex items-end gap-2 mb-3">
              <span className="font-display tabular-nums text-5xl md:text-6xl font-semibold text-ink tracking-tight leading-none">{MONTHLY_PRICE.golf_club}</span>
              <span className="text-muted text-base mb-1">/month</span>
            </div>
            <p className="text-muted text-[15px] mb-8">For a single club managing its own junior members.</p>

            <Link href="/signup?type=golf_club"
              className="btn btn-secondary btn-lg w-full mb-8">
              Get started →
            </Link>

            <ul className="space-y-3">
              {clubFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[15px]">
                  <Check className="text-ink" />
                  <span className="text-body">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* County Union — featured */}
          <div className="relative card border-2 border-ink p-7 md:p-10 shadow-raise">
            <div className="absolute top-5 right-5">
              <span className="text-[11px] font-semibold tracking-wider px-2.5 py-1 rounded-full bg-ink text-on-ink">
                MOST POPULAR
              </span>
            </div>

            <div className="eyebrow mb-4 text-ink">County Union</div>
            <div className="flex items-end gap-2 mb-3">
              <span className="font-display tabular-nums text-5xl md:text-6xl font-semibold text-ink tracking-tight leading-none">{MONTHLY_PRICE.county_union}</span>
              <span className="text-muted text-base mb-1">/month</span>
            </div>
            <p className="text-muted text-[15px] mb-8">For county unions managing multiple member clubs and county events.</p>

            <Link href="/signup"
              className="btn btn-primary btn-lg w-full mb-8">
              Get started →
            </Link>

            <p className="eyebrow mb-3">Everything in Golf Club, plus</p>
            <ul className="space-y-3">
              {countyExtra.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[15px]">
                  <Check className="text-ink" />
                  <span className="text-body">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-center text-sm text-muted">
          Questions? <Link href="/#demo" className="link underline">Request a demo</Link>{' '}and we&apos;ll walk you through the platform before you commit.
        </p>
      </div>
    </section>
  )
}
