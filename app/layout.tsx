import './globals.css'
import { Inter, IBM_Plex_Sans } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-ibm-plex-sans',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${ibmPlexSans.variable} font-sans bg-background text-foreground`}>
        <Navbar
          logo="DHL Express Business"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Tracking', href: '/tracking' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Case Studies', href: '/case-studies' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Track Shipment"
          ctaHref="/tracking"
        />
        {children}
        <Footer
          brand="DHL Express Business Logistics"
          description="Express shipping, tracking visibility, and business support—built for international growth."
          columns={[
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
          ]}
          copyright="© 2026 DHL Express Business Logistics. This is a demo website blueprint for a DHL-style business site."
        />
      </body>
    </html>
  )
}
