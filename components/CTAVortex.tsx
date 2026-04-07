'use client';
import { Vortex } from '@/components/ui/backgrounds/vortex';
import { Button } from '@/components/ui/button';

interface CTAVortexProps {
  headline: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export default function CTAVortex({
  headline = 'Ready to Accelerate Your Business Outcomes?',
  description = 'Partner with experienced advisors to transform strategy into consistent execution and measurable growth.',
  ctaLabel = 'Schedule Consultation',
  ctaHref = '#contact',
  secondaryCtaLabel = 'Learn More',
  secondaryCtaHref = '#services',
}: Partial<CTAVortexProps>) {
  return (
    <section className="w-full mx-auto rounded-md h-[30rem] overflow-hidden bg-background">
      <Vortex backgroundColor="transparent" className="animate-fade-in-up flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full">
        <h2 className="text-foreground text-2xl md:text-6xl font-bold text-center">{headline}</h2>
        {description && <p className="text-muted-foreground text-sm md:text-xl max-w-xl mt-6 text-center">{description}</p>}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
          <Button size="lg" className="px-8 py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:scale-105" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Button variant="outline" size="lg" className="px-8 py-6 text-lg border-primary text-foreground hover:bg-muted transition-all duration-200 hover:scale-105" asChild>
              <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
            </Button>
          )}
        </div>
      </Vortex>
    </section>
  );
}
