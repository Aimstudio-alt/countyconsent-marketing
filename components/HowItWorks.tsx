import AddJuniorsMockup from './mockups/AddJuniorsMockup'
import TripSetupMockup from './mockups/TripSetupMockup'
import EmailMockup from './mockups/EmailMockup'
import ConsentFormMockup from './mockups/ConsentFormMockup'
import StaffViewMockup from './mockups/StaffViewMockup'

const steps = [
  {
    number: '01',
    label: 'Register',
    title: 'Build your register',
    description: 'Import a membership list or add junior golfers individually — the first thing anyone does, whether you\'re a golf club or a county union.',
    mockup: <AddJuniorsMockup />,
  },
  {
    number: '02',
    label: 'Confirm',
    title: 'Check the contact details',
    description: 'Emails imported from a spreadsheet are held unconfirmed until someone confirms each one genuinely belongs to a parent or guardian. Nothing is sent to them until they are.',
    mockup: null,
  },
  {
    number: '03',
    label: 'Send',
    title: 'Send consent requests',
    description: 'Send to everyone confirmed at once, or chase a single parent individually — whichever the moment calls for.',
    mockup: <EmailMockup />,
  },
  {
    number: '04',
    label: 'Consent',
    title: 'Parents complete the form',
    description: 'Consent, emergency contacts, medical information, GP details and permissions — completed from any device, no printing or chasing paperwork.',
    mockup: <ConsentFormMockup />,
  },
  {
    number: '05',
    label: 'Record',
    title: 'Everything on the golfer\'s record',
    description: 'Consent, medical alerts and emergency contacts live on the golfer\'s own record — searchable at any time, with no trip required.',
    mockup: <StaffViewMockup />,
  },
  {
    number: '06',
    label: 'Trips',
    title: 'Trips, optional',
    description: 'County unions can group golfers from the register for an event. Entirely optional, and mainly used by county unions rather than individual clubs.',
    mockup: <TripSetupMockup />,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-alt">
      <div className="container-cc">

        {/* Section header */}
        <div className="text-center mb-4 md:mb-6">
          <div className="eyebrow mb-5">
            How it works
          </div>
          <h2 className="heading-lg mb-5">
            From register to record<br className="hidden md:block" /> in six steps
          </h2>
          <p className="lede max-w-2xl mx-auto">
            A complete walkthrough of how CountyConsent works — from building your register to keeping every golfer&apos;s record ready, whenever a trip comes up.
          </p>
        </div>

        {/* Steps */}
        {steps.map((step, i) => {
          const isEven = i % 2 === 1
          return (
            <div key={step.number} className={`py-14 md:py-20 ${i > 0 ? 'border-t border-line' : ''}`}>
              <div className={step.mockup ? 'grid md:grid-cols-2 gap-10 md:gap-20 items-center' : ''}>

                {/* Text */}
                <div className={`min-w-0 ${step.mockup ? (isEven ? 'md:order-2' : '') : 'max-w-2xl mx-auto text-center'}`}>
                  {/* Giant step number */}
                  <div className="font-display font-semibold tabular-nums leading-none mb-4 select-none"
                    style={{fontSize:'clamp(72px,14vw,112px)',color:'transparent',WebkitTextStroke:'1.5px var(--cc-line-strong)',lineHeight:1}}>
                    {step.number}
                  </div>

                  <div className={`flex items-center gap-3 mb-4 -mt-2 ${step.mockup ? '' : 'justify-center'}`}>
                    <span className="pill uppercase tracking-widest text-[11px] bg-surface">
                      {step.label}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-semibold tracking-tight leading-snug mb-4 text-text">
                    {step.title}
                  </h3>
                  <p className="text-[17px] md:text-lg leading-relaxed text-body">
                    {step.description}
                  </p>

                  {i < steps.length - 1 && (
                    <div className={`mt-8 flex items-center gap-3 ${step.mockup ? '' : 'justify-center'}`}>
                      <div className="h-px w-8 bg-line-strong" />
                      <span className="text-sm font-medium text-muted">then</span>
                      <svg className="w-4 h-4 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Mockup */}
                {step.mockup && (
                  <div className={`min-w-0 ${isEven ? 'md:order-1' : ''}`}>
                    {step.mockup}
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {/* Illustration disclaimer */}
        <div className="pt-2 pb-8 text-center border-t border-line">
          <p className="text-xs text-subtle pt-6">
            Screen mockups shown are for illustration purposes only and may not reflect the exact appearance of the live platform.
          </p>
        </div>

        {/* CTA block */}
        <div className="card p-8 md:p-10 text-center">
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-text mb-3">Ready to see it in action?</h3>
          <p className="lede mb-7 max-w-xl mx-auto">
            We&apos;ll walk you through the whole flow live, tailored to your organisation&apos;s setup.
          </p>
          <a href="#demo" className="btn btn-primary btn-lg w-full sm:w-auto">
            Request a demo
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
