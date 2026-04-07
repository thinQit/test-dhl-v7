export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ServicesGrid from '@/components/ServicesGrid'
import AboutSplit from '@/components/AboutSplit'
import TeamGrid from '@/components/TeamGrid'
import TestimonialsGrid from '@/components/TestimonialsGrid'
import CaseStudiesGrid from '@/components/CaseStudiesGrid'
import CTABanner from '@/components/CTABanner'
import ContactForm from '@/components/ContactForm'
import ScrollReveal from '@/components/ScrollReveal'

export default function HomePage() {
  return (
    <main>
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Express shipping that keeps your business moving—worldwide."
          subtitle="Create shipments in minutes, track every milestone in real time, and choose transparent pricing for documents, parcels, and freight—powered by DHL Express reliability."
          primaryCta={{ label: 'Track a shipment', href: '/tracking' }}
          secondaryCta={{ label: 'Get a quote', href: '/pricing' }}
        />
      </div>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-muted py-20 md:py-24">
          <ServicesGrid />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-background py-20 md:py-24">
          <AboutSplit />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-muted py-20 md:py-24">
          <TeamGrid />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-background py-20 md:py-24">
          <TestimonialsGrid />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-muted py-20 md:py-24">
          <CaseStudiesGrid />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-background py-20 md:py-24">
          <CTABanner />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-muted py-20 md:py-24">
          <ContactForm
            headline="Contact DHL Express Business"
            subheadline="Tell us what you ship and where you ship it—we’ll recommend the best service and provide a clear quote."
            contactInfo={[
              { icon: 'Handshake', label: 'Sales & onboarding', value: 'Mon–Fri, 9:00–18:00' },
              { icon: 'Headset', label: 'Shipment support', value: '24/7 support' },
              { icon: 'FileText', label: 'Customs questions', value: 'Mon–Fri, 9:00–18:00' },
            ]}
          />
        </section>
      </ScrollReveal>
    </main>
  )
}
