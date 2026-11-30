import type { Metadata } from 'next'
import Link from 'next/link'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'

export const metadata: Metadata = {
  title: 'Pricing — CountyConsent',
  description: 'Simple, transparent monthly pricing for CountyConsent — everything included, no hidden fees.',
}

export default function PricingPage() {
  return (
    <>
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="CountyConsent" width={32} height={32} className="w-8 h-8 rounded-lg flex-shrink-0" />
            <span className="font-semibold text-gray-900">CountyConsent</span>
          </Link>
          <Link
            href="/#demo"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-green-700 text-white text-sm font-medium hover:bg-green-800 transition-colors"
          >
            Request a demo
          </Link>
        </div>
      </header>

      <main className="bg-white pt-10">
        <Pricing />
        <FAQ />
      </main>

      <footer className="bg-white border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} CountyConsent. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
