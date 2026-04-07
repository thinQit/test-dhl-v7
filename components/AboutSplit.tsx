"use client";

import Image from 'next/image'

interface AboutSplitProps {
  title?: string
  mission?: string
  valueProps?: string[]
  address?: string
  hours?: string[]
  imageSrc?: string
}

export default function AboutSplit({
  title = 'About DHL Express Logistics',
  mission = 'We connect businesses to global markets through fast, dependable, and transparent logistics solutions.',
  valueProps = ['Trusted global network', 'End-to-end visibility', 'Compliance-first operations', 'Customer-first support'],
  address = 'DHL Business Center, 121 Logistics Avenue, New York, NY 10001',
  hours = ['Mon–Fri: 7:00 AM – 8:00 PM', 'Sat: 8:00 AM – 4:00 PM', 'Sun: Emergency support only'],
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771576881/site-images/corporate/11901335.jpg',
}: Partial<AboutSplitProps>) {
  return (
    <section id="about" className="bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-6">
        <div>
          <h2 className="text-3xl font-semibold text-[#333333] md:text-4xl">{title}</h2>
          <p className="mt-4 text-[#333333]/80">{mission}</p>
          <ul className="mt-6 space-y-2">
            {valueProps.map((item) => (
              <li key={item} className="text-sm text-[#333333]">• {item}</li>
            ))}
          </ul>
          <div className="mt-8 rounded-xl border bg-[#F5F5F5] p-5">
            <p className="text-sm font-semibold text-[#333333]">Address</p>
            <p className="mt-1 text-sm text-[#333333]/80">{address}</p>
            <p className="mt-4 text-sm font-semibold text-[#333333]">Operating Hours</p>
            {hours.map((line) => (
              <p key={line} className="text-sm text-[#333333]/80">{line}</p>
            ))}
          </div>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-xl">
          <Image src={imageSrc} alt="DHL team in logistics hub" fill className="object-cover" unoptimized />
        </div>
      </div>
    </section>
  )
}
