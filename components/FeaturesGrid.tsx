"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Globe, Shield, Zap, Briefcase, BarChart3, Users, Star, Sparkles, Truck, ShoppingCart } from 'lucide-react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesGridProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  features: Feature[];
}

const iconMap: Record<string, React.ElementType> = { Truck, ShoppingCart, 
  Globe,
  Shield,
  Zap,
  Briefcase,
  BarChart3,
  Users,
  Star,
  Sparkles,
};

export default function FeaturesGrid({
  badge = 'Our Services',
  headline = 'Strategic Business Services Built for Measurable Growth',
  subheadline = 'From planning to execution, we help organizations streamline operations, reduce risk, and unlock sustainable performance.',
  features = [
    { icon: 'Briefcase', title: 'Business Strategy', description: 'Define clear priorities, align teams, and move faster with confidence.' },
    { icon: 'BarChart3', title: 'Performance Analytics', description: 'Turn your data into actionable insight with executive-ready reporting.' },
    { icon: 'Shield', title: 'Risk & Compliance', description: 'Stay audit-ready and protected with robust governance frameworks.' },
    { icon: 'Users', title: 'Team Enablement', description: 'Equip your people with practical systems and process playbooks.' },
    { icon: 'Globe', title: 'Market Expansion', description: 'Enter new regions with localized planning and scalable operations.' },
    { icon: 'Zap', title: 'Process Optimization', description: 'Eliminate bottlenecks and improve delivery speed across departments.' },
  ],
}: Partial<FeaturesGridProps>) {
  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          {badge && <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>}
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="animate-fade-in-up mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            const Icon = iconMap[feature.icon] || Sparkles;
            return (
              <Card key={index} className="card-hover border-border bg-card shadow-sm transition-all duration-200">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {React.createElement(Icon, { className: 'h-6 w-6' })}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
