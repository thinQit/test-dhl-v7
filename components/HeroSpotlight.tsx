'use client';
import { Spotlight } from '@/components/ui/backgrounds/spotlight';
import { TypewriterEffect } from '@/components/ui/text/typewriter-effect';
import { Button } from '@/components/ui/button';

interface HeroSpotlightProps {
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  imageSrc?: string;
}

export default function HeroSpotlight({
  headline = 'Trusted Business Advisory for Sustainable Growth',
  subheadline = 'We help leadership teams improve clarity, execution, and outcomes through practical strategy and measurable transformation.',
  primaryCta = { label: 'Book a Consultation', href: '#contact' },
  secondaryCta = { label: 'View Services', href: '#services' },
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577700/site-images/hero-backgrounds/13551578.jpg',
}: Partial<HeroSpotlightProps>) {
  var words = headline.split(' ').map(function (word) {
    return { text: word, className: 'text-foreground' };
  });

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex flex-col items-center justify-center overflow-hidden rounded-md bg-background antialiased">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#FFCC00" />
      {imageSrc && (
        <div className="absolute inset-0 z-0">
          <img src={imageSrc} alt="" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-background/40" />
        </div>
      )}
      <div className="animate-fade-in-up relative z-10 mx-auto w-full max-w-4xl p-4 pt-20 md:pt-0 text-center">
        <TypewriterEffect words={words} className="text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl" cursorClassName="bg-primary" />
        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">{subheadline}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="px-8 py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:scale-105" asChild>
            <a href={primaryCta.href}>{primaryCta.label}</a>
          </Button>
          {secondaryCta && (
            <Button variant="outline" size="lg" className="px-8 py-6 text-lg border-primary text-foreground hover:bg-muted transition-all duration-200 hover:scale-105" asChild>
              <a href={secondaryCta.href}>{secondaryCta.label}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
