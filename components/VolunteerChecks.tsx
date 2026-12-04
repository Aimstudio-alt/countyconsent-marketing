import PeopleChecksMockup from './mockups/PeopleChecksMockup'

// People and checks in the app: describe only what it does. No claims about
// what the law or any governing body requires, and no em dashes.
const points = [
  'DBS check type, date issued, decision and renewal date',
  'Whether they are on the DBS Update Service, and when you last checked',
  'Safeguarding training, such as Safeguarding & Protecting Children (SPC)',
  'Renewal periods you set yourself',
  'The dashboard shows what has expired or is due within 30 or 90 days',
  'Email reminders go to your welfare officer, and to the person themselves if you have their email, before anything runs out',
  'When someone leaves, their records are deleted automatically after a period you choose',
]

export default function VolunteerChecks() {
  return (
    <section id="volunteer-checks" className="section border-b border-line">
      <div className="container-cc">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div className="min-w-0">
            <div className="eyebrow mb-5">Volunteer checks and training</div>
            <h2 className="heading-lg mb-5">
              Know whose checks are due<br className="hidden md:block" /> before they run out
            </h2>
            <p className="lede mb-8">
              Keep a record of each volunteer&apos;s, coach&apos;s, team manager&apos;s and welfare officer&apos;s DBS check and safeguarding training, alongside your junior register. Only your club or county admins can see it.
            </p>

            <ul className="space-y-3.5 mb-8">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-ink text-on-ink">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-body font-medium text-[15px]">{p}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl p-5 md:p-6 border border-line border-l-4 border-l-ink bg-warm">
              <p className="font-semibold text-text leading-snug">
                We never upload or store DBS certificates. Only a record of the check is kept.
              </p>
            </div>
          </div>

          <div className="min-w-0">
            <PeopleChecksMockup />
          </div>
        </div>
      </div>
    </section>
  )
}
