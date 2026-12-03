export default function TestimonialPullQuote() {
  return (
    <section className="py-12 md:py-14 bg-surface border-b border-line">
      <div className="container-cc max-w-3xl text-center">
        <div className="relative">
          <span className="absolute -top-4 left-0 text-6xl md:text-7xl font-semibold leading-none select-none pointer-events-none text-line-strong"
            style={{ fontFamily: 'Georgia, serif' }}>
            &ldquo;
          </span>
          <p className="font-display text-xl md:text-2xl font-semibold italic px-6 sm:px-8 leading-snug text-text">
            Kevin transformed a simple idea into an outstanding safeguarding system, combining vision, expertise and dedication to deliver a solution that exceeded all our expectations.
          </p>
          <span className="absolute -bottom-6 right-0 text-6xl md:text-7xl font-semibold leading-none select-none pointer-events-none text-line-strong"
            style={{ fontFamily: 'Georgia, serif', lineHeight: 0 }}>
            &rdquo;
          </span>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <div className="h-px w-8 bg-line-strong hidden sm:block" />
          <span className="text-sm font-semibold text-ink">Paul Tinkler</span>
          <span className="text-sm text-subtle">—</span>
          <span className="text-sm text-muted">Junior Safeguarding Chair, Durham County Golf Union</span>
          <div className="h-px w-8 bg-line-strong hidden sm:block" />
        </div>
      </div>
    </section>
  )
}
