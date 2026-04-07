"use client";

import Link from 'next/link'

interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}

interface FooterProps {
  brand?: string
  description?: string
  columns?: FooterColumn[]
  copyright?: string
  className?: string
}

export default function Footer({
  brand = 'DHL Express Business Logistics',
  description = 'Express shipping, tracking visibility, and business support—built for international growth.',
  columns = [
    {
      title: 'Services',
      links: [
        { label: 'Express Worldwide', href: '/services#express-worldwide' },
        { label: 'Domestic Express', href: '/services#domestic-express' },
        { label: 'eCommerce Solutions', href: '/services#ecommerce' },
        { label: 'Customs Support', href: '/services#customs' },
      ],
    },
    {
      title: 'Tools',
      links: [
        { label: 'Tracking', href: '/tracking' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Case Studies', href: '/case-studies' },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
      ],
    },
  ],
  copyright = '© 2026 DHL Express Business Logistics. This is a demo website blueprint for a DHL-style business site.',
  className = '',
}: Partial<FooterProps>) {
  return (
    <footer className={`bg-foreground ${className}`}>
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold text-background">{brand}</h3>
            <p className="text-sm text-background/80">{description}</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 font-semibold text-background">{col.title}</h4>
              <ul className="space-y-2 text-sm text-background/80">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-background/20 pt-6 text-xs text-background/70">
          {copyright}
        </div>
      </div>
    </footer>
  )
}
