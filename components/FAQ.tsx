import { faqs } from '@/lib/faqs'

// Server-rendered: every answer is in the HTML (a native <details> accordion,
// no client JavaScript), so search engines and the FAQPage JSON-LD on the
// homepage see the same text a visitor does.
function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-line last:border-0">
      <summary className="w-full text-left py-5 min-h-[44px] flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="font-semibold text-text text-base min-w-0 group-hover:underline underline-offset-4">{q}</span>
        <svg
          className="w-5 h-5 text-muted flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="pb-5 -mt-1">
        <p className="text-body leading-relaxed">{a}</p>
      </div>
    </details>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="section">
      <div className="container-cc max-w-3xl">
        <div className="text-center mb-10 md:mb-12">
          <div className="eyebrow mb-5">
            FAQ
          </div>
          <h2 className="heading-lg">
            Questions answered
          </h2>
        </div>

        <div className="card px-5 md:px-8">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  )
}
