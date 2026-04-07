"use client";

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Tier {
  name: string
  price: string
  features: string[]
  highlighted?: boolean
}

interface PricingTiersProps {
  title?: string
  tiers?: Tier[]
}

export default function PricingTiers({
  title = 'Flexible Pricing for Every Shipment Profile',
  tiers = [
    { name: 'Starter', price: '$19/shipment', features: ['Domestic economy', 'Basic tracking', 'Email support'] },
    { name: 'Business', price: '$39/shipment', features: ['Express priority', 'Advanced tracking', 'Customs support'], highlighted: true },
    { name: 'Enterprise', price: 'Custom', features: ['Volume discounts', 'Dedicated manager', 'API integration'] },
  ],
}: Partial<PricingTiersProps>) {
  return (
    <section id="pricing" className="py-20 md:py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-3xl font-semibold text-foreground md:text-4xl">{title}</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className="rounded-xl border border-border bg-card p-6"
              style={tier.highlighted ? { borderColor: 'hsl(var(--accent))', boxShadow: '0 0 0 2px rgba(212,5,17,0.1)' } : {}}
            >
              <h3 className="text-xl font-semibold text-foreground">{tier.name}</h3>
              <p className="mt-2 text-2xl font-bold" style={{ color: tier.highlighted ? 'hsl(var(--accent))' : 'inherit' }}>{tier.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                {tier.features.map((f) => <li key={f}>• {f}</li>)}
              </ul>
              <Button className="mt-6 w-full text-background min-h-10"
                style={{
                  backgroundColor: tier.highlighted ? 'hsl(var(--accent))' : 'hsl(var(--foreground))'
                }}>
                Choose {tier.name}
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-10 overflow-x-auto rounded-xl border border-border bg-card">
          <table className="min-w-[640px] w-full text-left text-sm">
            <thead className="bg-primary">
              <tr>
                <th className="px-4 py-3 text-foreground">Zone</th>
                <th className="px-4 py-3 text-foreground">Transit Estimate</th>
                <th className="px-4 py-3 text-foreground">From Rate</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t"><td className="px-4 py-3">Zone 1 (Domestic)</td><td className="px-4 py-3">1–2 days</td><td className="px-4 py-3">$19</td></tr>
              <tr className="border-t"><td className="px-4 py-3">Zone 2 (Regional)</td><td className="px-4 py-3">2–4 days</td><td className="px-4 py-3">$29</td></tr>
              <tr className="border-t"><td className="px-4 py-3">Zone 3 (International)</td><td className="px-4 py-3">3–6 days</td><td className="px-4 py-3">$39</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
