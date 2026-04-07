export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ContactForm from '@/components/ContactForm'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function ContactPage() {
  return (
    <main>
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Talk to DHL Express about business shipping"
          subtitle="Get help with pricing, onboarding, customs documentation, or shipment support. We’ll respond within 1 business day for sales and quotes."
          primaryCta={{ label: 'Request a quote', href: '/contact?intent=quote#contact-form' }}
          secondaryCta={{ label: 'Track a shipment', href: '/tracking' }}
        />
      </div>

      <ScrollReveal>
        <section id="contact-form" className="animate-fade-in-up bg-muted py-20 md:py-24">
          <ContactForm
            headline="Send us your shipping details"
            subheadline="The more you share (lanes, weights, frequency), the faster we can recommend services and pricing options."
            contactInfo={[
              { icon: 'Phone', label: 'Business phone', value: '+1 (800) 225-5345' },
              { icon: 'Mail', label: 'Email', value: 'business@dhl.example' },
            ]}
          />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-background py-20 md:py-24">
          <CTABanner />
        </section>
      </ScrollReveal>
    </main>
  )
}
