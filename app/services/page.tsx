export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import FeaturesGrid from '@/components/FeaturesGrid'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function ServicesPage() {
  return (
    <main>
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Choose the right DHL Express service for every shipment"
          subtitle="Compare delivery speed, shipment types, and support options—then talk to a specialist to tailor the best setup for your lanes."
          primaryCta={{ label: 'Get a recommendation', href: '/contact?intent=consultation' }}
          secondaryCta={{ label: 'See pricing', href: '/pricing' }}
        />
      </div>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-muted py-20 md:py-24">
          <FeaturesGrid
            badge="Service Details"
            headline="Service levels and what they’re best for"
            subheadline="A practical breakdown to match service to urgency, weight, and destination."
            features={[
              {
                icon: 'Plane',
                title: 'Express Worldwide',
                description: 'Best for international parcels and documents where delivery certainty matters.',
              },
              {
                icon: 'Truck',
                title: 'Domestic Express',
                description: 'Best for in-country shipments that need fast delivery and predictable pickup.',
              },
              {
                icon: 'ShoppingCart',
                title: 'eCommerce Parcel Solutions',
                description: 'Best for online stores shipping multiple parcels daily with returns needs.',
              },
              {
                icon: 'FileCheck',
                title: 'Customs & Trade Support',
                description: 'Best for teams shipping internationally who want fewer clearance delays.',
              },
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
