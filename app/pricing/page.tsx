import type { Metadata } from 'next'
import Link from 'next/link'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import { Brand } from '@/components/Brand'

export const metadata: Metadata = {
  title: 'Pricing — CountyConsent',
  description: 'Simple, transparent monthly pricing for CountyConsent — everything included, no hidden fees.',
}

export default function PricingPage() {
  return (
    <>
      <header className="bg-white border-b border-line">
        <div className="container-cc h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center min-w-0">
            <Brand size={32} />
          </Link>
          <Link
            href="/#demo"
            className="btn btn-primary"
          >
            Request a demo
          </Link>
        </div>
      </header>

      <main className="bg-white pt-10">
        <Pricing />
        <FAQ />
      </main>

      <footer className="bg-warm border-t border-line py-8">
        <div className="container-cc text-center text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} CountyConsent. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
