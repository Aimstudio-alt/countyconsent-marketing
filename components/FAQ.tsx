'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'Is there a setup fee?',
    a: 'No. There are no setup fees, no onboarding fees, and no hidden costs of any kind. Your subscription covers everything.',
  },
  {
    q: 'How many staff users can we have?',
    a: 'Unlimited. Add as many coaches, administrators, and county staff as you need. Your subscription covers your entire organisation.',
  },
  {
    q: 'Where is our data stored?',
    a: 'Your data is stored in the UK and EU. A small number of service providers, such as our email and payment providers, are based in the US. Any transfer is covered by UK-approved safeguards such as the International Data Transfer Agreement or Standard Contractual Clauses. Your data handling is built to support UK GDPR compliance.',
  },
  {
    q: 'Do you store DBS certificates?',
    a: 'No. We never upload or store DBS certificates, and CountyConsent refuses any file you try to add. Only a record of the check is kept: the check type, certificate number, date issued, decision, DBS Update Service status and renewal date. The certificate number is hidden on screen apart from its last four digits.',
  },
  {
    q: 'Who can see volunteer check records?',
    a: 'Only your club or county admins. Team managers and other staff users cannot see them. SentinelHQ staff can access them for support and maintenance only.',
  },
  {
    q: 'Can we cancel anytime?',
    a: 'Yes. You can cancel at any time and your subscription will run until the end of the current monthly billing period.',
  },
  {
    q: 'Is it really built for golf organisations?',
    a: 'Yes. CountyConsent was built in direct partnership with Durham County Golf Union and is designed for both county unions and individual golf clubs. It reflects how clubs and counties really work, and helps them keep clear, complete safeguarding and consent records they can show when asked.',
  },
  {
    q: 'Can I see the platform before signing up?',
    a: 'Yes. You can try the interactive demo on our website, or request a guided walkthrough with our team. We\'ll show you the full platform and answer any questions before you commit to anything.',
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-line last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="group w-full text-left py-5 min-h-[44px] flex items-center justify-between gap-4"
      >
        <span className="font-semibold text-text text-base min-w-0 group-hover:underline underline-offset-4">{q}</span>
        <svg
          className={`w-5 h-5 text-muted flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-5 -mt-1">
          <p className="text-body leading-relaxed">{a}</p>
        </div>
      )}
    </div>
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
