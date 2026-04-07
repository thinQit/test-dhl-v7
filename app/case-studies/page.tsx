export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import CaseStudiesGrid from '@/components/CaseStudiesGrid'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function CaseStudiesPage() {
  return (
    <main>
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Case studies: shipping outcomes you can measure"
          subtitle="See how businesses improve delivery communication, reduce customs friction, and scale international shipping with DHL Express workflows."
          primaryCta={{ label: 'Get similar results', href: '/contact?intent=consultation' }}
          secondaryCta={{ label: 'See services', href: '/services' }}
        />
      </div>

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
    </main>
  )
}
