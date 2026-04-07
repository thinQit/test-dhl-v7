'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, PackageCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  logo?: string
  navItems?: NavItem[]
  ctaLabel?: string
  ctaHref?: string
  // Optionally add secondary CTA as needed by layout.tsx in future
  className?: string
}

export default function Navbar({
  logo = 'DHL Express',
  navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Tracking', href: '#tracking' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaLabel,
  ctaHref,
  className = '',
}: Partial<NavbarProps>) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className={cn('sticky top-0 z-50 border-b bg-background/95 backdrop-blur', className)}>
      {/* DHL yellow top bar */}
      <div className="h-2 w-full bg-primary" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-md bg-accent"
          >
            <PackageCheck className="h-5 w-5 text-accent-foreground" />
          </div>
          <span className="font-semibold text-foreground">{logo}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-foreground hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {ctaLabel && ctaHref && (
            <Button
              className="rounded-lg px-5 py-2 font-medium bg-primary text-primary-foreground hover:bg-primary/90 min-h-10"
              asChild
            >
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          )}
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden" aria-label="Toggle menu">
          {isOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
        </button>
      </div>

      <div className={cn('border-t bg-background md:hidden', isOpen ? 'block' : 'hidden')}>
        <div className="space-y-4 px-4 py-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block text-sm font-medium text-foreground hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <div className="grid grid-cols-1 gap-2 pt-2">
            {ctaLabel && ctaHref && (
              <Button
                className="w-full text-primary-foreground bg-primary hover:bg-primary/90 min-h-10"
                asChild
              >
                <Link href={ctaHref}>{ctaLabel}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
