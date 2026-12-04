import Image from 'next/image'
import Link from 'next/link'
import { Brand } from './Brand'

const CYBER_ESSENTIALS_URL =
  'https://registry.blockmarktech.com/certificates/bae84c84-f87c-42c1-bc3b-b4300223747d/?share_key=SdJHlpcDw_YpG0-eTE8GmmUzmJjpEDvQ5RNjVHS6SPU'

export default function Footer() {
  return (
    <footer className="bg-warm border-t border-line">
      <div className="container-cc py-14 md:py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Brand size={36} />
            </div>
            <p className="text-sm leading-relaxed mb-5 text-muted max-w-sm">
              Junior Golf Safeguarding, Done Right. A GDPR-compliant digital consent system built specifically for golf clubs and county unions.
            </p>
            <Link href="/#demo" className="btn btn-primary">
              Request a demo
            </Link>
          </div>

          {/* Links */}
          <div>
            <h4 className="eyebrow mb-5">Platform</h4>
            <ul className="space-y-3">
              {[['Features','/#features'],['How it works','/#how-it-works'],['Pricing','/#pricing'],['FAQ','/#faq']].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-sm text-ink hover:underline underline-offset-4">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance */}
          <div>
            <h4 className="eyebrow mb-5">Compliance</h4>
            <ul className="space-y-3">
              {['UK GDPR compliant','ICO-ready audit exports','UK and EU data storage'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-body">
                  <svg className="w-3.5 h-3.5 flex-shrink-0 text-ink" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cyber Essentials */}
        <div className="pt-8 pb-8 border-t border-line flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
          <a href={CYBER_ESSENTIALS_URL} target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
            <Image
              src="/cyber-essentials.png"
              alt="Cyber Essentials Certified"
              width={1136}
              height={427}
              className="h-8 w-auto"
            />
          </a>
          <p className="text-xs text-muted">
            SentinelHQ Limited is Cyber Essentials certified.{' '}
            <a href={CYBER_ESSENTIALS_URL} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
              Verify certificate
            </a>
          </p>
        </div>

        <div className="pt-8 border-t border-line flex flex-col md:flex-row items-center md:items-start justify-between gap-4 text-center md:text-left">
          <div className="space-y-2 max-w-xl min-w-0">
            <p className="text-xs text-muted">
              &copy; {new Date().getFullYear()} CountyConsent. All rights reserved. Built in partnership with Durham County Golf Union.
            </p>
            <p className="text-xs text-muted leading-relaxed">
              SentinelHQ Limited. Registered in England and Wales, company number 17242389. Registered office: 32 Thornbridge, Washington, NE38 8TJ. ICO registration number{' '}
              <a href="https://ico.org.uk/ESDWebPages/Entry/ZC175485" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                ZC175485
              </a>
              .
            </p>
          </div>
          <nav className="flex items-center gap-4 text-xs">
            {[['Privacy','/legal/privacy'],['Cookies','/legal/cookies'],['Terms','/legal/terms']].map(([label, href]) => (
              <a key={label} href={href} className="text-ink hover:underline underline-offset-4">{label}</a>
            ))}
          </nav>
          <p className="text-xs text-muted">
            UK GDPR · ICO registered · Data stored in the UK and EU
          </p>
        </div>
      </div>
    </footer>
  )
}
