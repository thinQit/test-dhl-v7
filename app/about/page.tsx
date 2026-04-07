export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import AboutSplit from '@/components/AboutSplit'
import TeamGrid from '@/components/TeamGrid'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function AboutPage() {
  return (
    <main>
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Built for time-critical business shipping"
          subtitle="We help businesses ship internationally with predictable delivery expectations, customs confidence, and real-time visibility—so you can scale without surprises."
          primaryCta={{ label: 'Meet the team', href: '/about#team' }}
          secondaryCta={{ label: 'Contact us', href: '/contact' }}
        />
      </div>

      <ScrollReveal>
        <section className="animate-fade-in-up bg-muted py-20 md:py-24">
          <AboutSplit />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="team" className="animate-fade-in-up bg-background py-20 md:py-24">
          <TeamGrid />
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
