const testimonials = [
  {
    quote: [
      'Durham County Golf Union has benefited enormously from working with Kevin Jager in the development and implementation of CountyConsent.',
      'Kevin took an initial concept and, through his expertise, innovation and commitment, developed a comprehensive digital safeguarding and parental consent system that has transformed our processes. The platform has significantly reduced administration, improved access to critical safeguarding information and strengthened our ability to support young and vulnerable participants effectively.',
      'Throughout the project, Kevin demonstrated a clear understanding of our requirements and worked collaboratively to ensure the system met the needs of the organisation. His professionalism, responsiveness and technical knowledge were outstanding.',
      'CountyConsent has exceeded our expectations and provides a model that could be successfully adopted across many sports and activities. We are grateful for Kevin’s contribution and would confidently recommend his services to other organisations seeking innovative digital solutions.',
    ],
    name: 'Paul Tinkler',
    role: 'Junior Safeguarding Chair',
    org: 'Durham County Golf Union',
    image: '/paultinkler.jpg',
    initials: 'PT',
  },
  {
    quote: [
      'CountyConsent has taken the pain out of junior consent for us. Parents complete everything online, our safeguarding team can see exactly who’s covered at a glance, and it even syncs with our GolfGenius platform — nothing gets lost in email chains or paper forms.',
      'Setup was straightforward and the support has been first class. I’d recommend it to any county union or club.',
    ],
    name: 'Simon Coultas',
    role: 'Secretary',
    org: 'Northumberland Union of Golf Clubs',
    image: '/simoncoultas.png',
    initials: 'SC',
  },
]

export default function Testimonial() {
  return (
    <section className="section border-t border-line">
      <div className="container-cc">
        <div className="text-center mb-10 md:mb-12">
          <div className="eyebrow mb-5">
            Testimonials
          </div>
          <h2 className="heading-lg">
            Trusted by county golf leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-2 items-start">
          {testimonials.map((t) => (
            <div key={t.name} className="card-warm overflow-hidden">
              <div className="p-6 sm:p-8 md:p-10">
                {/* Quote mark */}
                <div className="text-7xl md:text-8xl font-semibold leading-none mb-2 select-none text-line-strong" style={{ fontFamily: 'Georgia, serif', lineHeight: '0.8' }}>
                  &ldquo;
                </div>

                <blockquote className="text-body text-base md:text-lg leading-relaxed space-y-4 mb-8 md:mb-10">
                  {t.quote.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </blockquote>

                {/* Attribution */}
                <div className="flex items-center gap-4 sm:gap-5 pt-6 md:pt-8 border-t border-line">
                  <div className="p-[2px] rounded-full flex-shrink-0 bg-surface border border-line-strong">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden">
                      {t.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={t.image}
                          alt={t.name}
                          className="w-full h-full object-cover object-center"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xl font-semibold bg-ink text-on-ink">
                          {t.initials}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-text font-semibold text-lg">{t.name}</div>
                    <div className="text-body text-sm font-medium">{t.role}</div>
                    <div className="text-muted text-sm mt-0.5">{t.org}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
