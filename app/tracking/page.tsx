export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import TrackingForm from '@/components/TrackingForm'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function TrackingPage() {
  return (
    <main>
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Track your shipment in real time"
          subtitle="Enter a tracking number to see pickup, transit, clearance, and delivery milestones—plus any exceptions that need attention."
          primaryCta={{ label: 'Track now', href: '#tracking-form' }}
          secondaryCta={{ label: 'Contact support', href: '/contact?intent=support' }}
        />
      </div>

      <ScrollReveal>
        <section id="tracking-form" className="animate-fade-in-up bg-muted py-20 md:py-24">
          <TrackingForm />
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
