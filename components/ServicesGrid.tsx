"use client";

import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Plane, Truck, ShieldCheck, Globe2, Clock3, Warehouse } from 'lucide-react'

interface ServiceItem {
  title: string
  description: string
  highlight: string
  icon: string
}

interface ServicesGridProps {
  title?: string
  services?: ServiceItem[]
  className?: string
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Plane,
  Truck,
  ShieldCheck,
  Globe2,
  Clock3,
  Warehouse,
}

export default function ServicesGrid({
  title = 'Shipping Services Built for Speed',
  services = [
    { title: 'Express International', description: 'Door-to-door delivery to 220+ countries.', highlight: 'Next-day lanes available', icon: 'Plane' },
    { title: 'Domestic Priority', description: 'Reliable domestic service with timed options.', highlight: 'Before 10:30 AM delivery', icon: 'Truck' },
    { title: 'Customs Brokerage', description: 'Reduce border delays with expert compliance.', highlight: 'Dedicated customs support', icon: 'ShieldCheck' },
    { title: 'Global Freight', description: 'Air, ocean, and road freight for heavy cargo.', highlight: 'Flexible transit planning', icon: 'Globe2' },
    { title: 'Time Definite', description: 'Precise service levels matched to urgency.', highlight: 'Same-day critical lanes', icon: 'Clock3' },
    { title: 'Warehousing', description: 'Inventory staging and fulfillment support.', highlight: 'Scalable contract logistics', icon: 'Warehouse' },
  ],
  className = '',
}: Partial<ServicesGridProps>) {
  return (
    <section id="services" className={cn('py-20 md:py-24', className)} style={{ backgroundColor: '#F5F5F5' }}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-3xl font-semibold text-[#333333] md:text-4xl">{title}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Globe2
            return (
              <Card key={service.title} className="rounded-xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg" style={{ backgroundColor: '#FFCC00' }}>
                  <Icon className="h-5 w-5 text-[#333333]" />
                </div>
                <h3 className="text-lg font-semibold text-[#333333]">{service.title}</h3>
                <p className="mt-2 text-sm text-[#333333]/80">{service.description}</p>
                <p className="mt-4 text-sm font-medium" style={{ color: '#D40511' }}>{service.highlight}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
