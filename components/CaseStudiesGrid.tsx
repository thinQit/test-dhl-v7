"use client";

import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'

interface CaseStudy {
  title: string
  challenge: string
  solution: string
  results: string
  href: string
}

interface CaseStudiesGridProps {
  title?: string
  studies?: CaseStudy[]
}

export default function CaseStudiesGrid({
  title = 'Case Studies',
  studies = [
    {
      title: 'Scaling Ecommerce Fulfillment in EMEA',
      challenge: 'Frequent late deliveries during seasonal peaks.',
      solution: 'Implemented priority lanes and regional consolidation.',
      results: 'On-time delivery improved from 86% to 97%.',
      href: '#',
    },
    {
      title: 'Medical Device Export Compliance',
      challenge: 'Complex customs documentation caused border holds.',
      solution: 'Introduced automated docs validation and customs desk.',
      results: 'Clearance time reduced by 42%.',
      href: '#',
    },
    {
      title: 'Automotive Parts Time-Critical Program',
      challenge: 'Production downtime from delayed inbound parts.',
      solution: 'Built 24/7 critical shipment control tower.',
      results: 'Line-stop incidents reduced by 60%.',
      href: '#',
    },
  ],
}: Partial<CaseStudiesGridProps>) {
  return (
    <section id="case-studies" className="py-20 md:py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-3xl font-semibold text-foreground md:text-4xl">{title}</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {studies.map((study) => (
            <Card key={study.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground">{study.title}</h3>
              <p className="mt-4 text-sm">
                <span className="font-semibold">Challenge:</span> {study.challenge}
              </p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Solution:</span> {study.solution}
              </p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Results:</span> {study.results}
              </p>
              <Link href={study.href} className="mt-5 inline-flex items-center text-sm font-medium text-accent hover:underline">
                Read full case <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
