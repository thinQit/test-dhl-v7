"use client";

import { Card } from '@/components/ui/card'
import { Star } from 'lucide-react'

interface Testimonial {
  quote: string
  name: string
  title: string
  company: string
  rating: number
}

interface TestimonialsGridProps {
  title?: string
  testimonials?: Testimonial[]
}

export default function TestimonialsGrid({
  title = 'What Our Clients Say',
  testimonials = [
    { quote: 'DHL helped us reduce international delivery times by 35%.', name: 'Jessica Lee', title: 'Supply Chain Manager', company: 'Nova Retail', rating: 5 },
    { quote: 'Reliable pickups, clear tracking, and excellent account support.', name: 'Omar Patel', title: 'Operations Lead', company: 'Urban Health Co.', rating: 5 },
    { quote: 'Customs delays dropped significantly after onboarding DHL.', name: 'Marta Silva', title: 'Logistics Director', company: 'TechBridge', rating: 4 },
  ],
}: Partial<TestimonialsGridProps>) {
  return (
    <section id="testimonials" className="bg-background py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-3xl font-semibold text-foreground md:text-4xl">{title}</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <Card key={item.name + idx} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-3 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={i < item.rating ? 'h-4 w-4 fill-primary text-primary' : 'h-4 w-4 text-muted-foreground'} />
                ))}
              </div>
              <p className="text-sm text-foreground/90">“{item.quote}”</p>
              <div className="mt-5">
                <p className="font-semibold text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.title}, {item.company}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
