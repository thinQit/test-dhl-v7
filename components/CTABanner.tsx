"use client";

import { Button } from '@/components/ui/button'

interface CTABannerProps {
  title?: string
  subtitle?: string
}

export default function CTABanner({
  title = 'Ready to Optimize Your Shipping Network?',
  subtitle = 'Talk to a DHL logistics specialist and get a tailored plan in 24 hours.',
}: Partial<CTABannerProps>) {
  return (
    <section className="py-14" style={{ backgroundColor: '#333333' }}>
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-6">
        <div>
          <p className="inline-block rounded-full px-3 py-1 text-xs font-semibold text-[#333333]" style={{ backgroundColor: '#FFCC00' }}>
            DHL BUSINESS SOLUTIONS
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white md:text-3xl">{title}</h3>
          <p className="mt-2 text-white/80">{subtitle}</p>
        </div>
        <Button className="rounded-lg px-6 py-3 font-medium text-white" style={{ backgroundColor: '#D40511' }}>
          Book a Consultation
        </Button>
      </div>
    </section>
  )
}
