import type { Metadata, Viewport } from 'next'
import { Inter, Inter_Tight } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight' })

// Browser chrome / home-screen colour. Matches --cc-surface in app/globals.css.
export const viewport: Viewport = { themeColor: '#ffffff' }

export const metadata: Metadata = {
  verification: {
    google: 'elOGT0nfkQPMg0fqY127indq6a6ZBmKYcnG_cemDgdM',
  },
  title: 'CountyConsent | Junior Golf Consent and Safeguarding',
  description:
    'CountyConsent is a GDPR-compliant digital consent system built specifically for golf clubs and county unions, so your staff have the right information, at the right time, every time.',
  // Fixed, not from env: og:image / twitter:image must always be absolute
  // https URLs on the public site, whatever NEXT_PUBLIC_SITE_URL is set to.
  metadataBase: new URL('https://countyconsent.co.uk'),
  openGraph: {
    title: 'CountyConsent | Junior Golf Consent and Safeguarding',
    description:
      'GDPR-compliant parental consent and safeguarding for junior golf. Built for clubs, county unions, and tour organisers across the UK and Ireland.',
    type: 'website',
    url: 'https://countyconsent.co.uk',
    siteName: 'CountyConsent',
    locale: 'en_GB',
    // og:image comes from app/opengraph-image.png (+ .alt.txt): Next adds the
    // absolute URL, width, height and type for every page.
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CountyConsent | Junior Golf Consent and Safeguarding',
    description:
      'GDPR-compliant parental consent and safeguarding for junior golf. Built for clubs, county unions, and tour organisers across the UK and Ireland.',
    // twitter:image comes from app/twitter-image.png (+ .alt.txt).
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
