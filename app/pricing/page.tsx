export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import PricingTiers from '@/components/PricingTiers'
import FAQAccordion from '@/components/FAQAccordion'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function PricingPage() {
  return (
    <main>
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Clear pricing for business shipping—no guesswork"
          subtitle="Estimate costs by zone and weight, then request a tailored quote for your lanes and volume. Duties and taxes may apply depending on destination and Incoterms."
          primaryCta={{ label: 'Request a quote', href: '/contact?intent=quote' }}
          secondaryCta={{ label: 'Track a shipment', href: '/tracking' }}
        />
      </div>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-muted py-20 md:py-24">
          <PricingTiers />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-background py-20 md:py-24">
          <FAQAccordion
            items={[
              {
                question: 'What affects the final shipping price?',
                answer:
                  'Final charges typically depend on destination zone, billable weight (actual vs dimensional), service level, fuel surcharge, and any remote area or special handling fees.',
              },
              {
                question: 'Are duties and taxes included?',
                answer:
                  'Duties and taxes depend on the destination country and Incoterms. We can help you choose Incoterms and prepare documentation to reduce clearance delays.',
              },
              {
                question: 'Can I get contract pricing for high volume?',
                answer:
                  'Yes. If you ship regularly (weekly or daily), request a business quote and we’ll tailor pricing to your lanes, weights, and pickup schedule.',
              },
            ]}
          />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-muted py-20 md:py-24">
          <CTABanner />
        </section>
      </ScrollReveal>
    </main>
  )
}
