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

export default function Home() {
  return (
    <>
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
