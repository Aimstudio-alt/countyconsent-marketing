import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
// Hidden for now (Paul Tinkler / Simon Coultas testimonials + photos) — re-enable once written consent is on file.
// import TestimonialPullQuote from '@/components/TestimonialPullQuote'
import Problem from '@/components/Problem'
import HowItWorks from '@/components/HowItWorks'
import DemoSection from '@/components/DemoSection'
import Features from '@/components/Features'
import VolunteerChecks from '@/components/VolunteerChecks'
import Compliance from '@/components/Compliance'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
// import Testimonial from '@/components/Testimonial'
import BookDemo from '@/components/BookDemo'
import Footer from '@/components/Footer'
import { faqJsonLd } from '@/lib/faqs'

export default function Home() {
  return (
    <>
      {/* FAQPage structured data, from the same array as the visible FAQ.
          Homepage only: /pricing shows the same FAQ without repeating it. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()).replace(/</g, '\\u003c') }}
      />
      <Nav />
      <main>
        <Hero />
        <Stats />
        {/* <TestimonialPullQuote /> — hidden, see import note above */}
        <Problem />
        <HowItWorks />
        <DemoSection />
        <Features />
        <VolunteerChecks />
        <Compliance />
        <Pricing />
        <FAQ />
        {/* <Testimonial /> — hidden, see import note above */}
        <BookDemo />
      </main>
      <Footer />
    </>
  )
}
