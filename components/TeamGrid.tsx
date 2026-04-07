"use client";

import Image from 'next/image'
import { Card } from '@/components/ui/card'

interface TeamMember {
  name: string
  role: string
  bio: string
  expertise: string[]
  photo: string
}

interface TeamGridProps {
  title?: string
  members?: TeamMember[]
}

export default function TeamGrid({
  title = 'Leadership Team',
  members = [
    {
      name: 'Alicia Morgan',
      role: 'Regional Operations Director',
      bio: 'Leads regional hub performance and service quality programs.',
      expertise: ['Operations', 'Network Planning'],
      photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577363/site-images/team-people/12903169.jpg',
    },
    {
      name: 'Daniel Chen',
      role: 'Head of Customs & Compliance',
      bio: 'Ensures smooth cross-border movement with robust compliance.',
      expertise: ['Customs', 'Regulatory'],
      photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577358/site-images/team-people/1181401.jpg',
    },
    {
      name: 'Priya Nair',
      role: 'Client Solutions Manager',
      bio: 'Designs tailored logistics strategies for enterprise accounts.',
      expertise: ['Consulting', 'Account Management'],
      photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/10375912.jpg',
    },
  ],
}: Partial<TeamGridProps>) {
  return (
    <section id="team" className="py-20 md:py-24" style={{ backgroundColor: '#F5F5F5' }}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 text-3xl font-semibold text-[#333333] md:text-4xl">{title}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <Card key={member.name} className="overflow-hidden rounded-xl border bg-white">
              <div className="relative h-56">
                <Image src={member.photo} alt={member.name} fill className="object-cover" unoptimized />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-[#333333]">{member.name}</h3>
                <p className="text-sm font-medium" style={{ color: '#D40511' }}>{member.role}</p>
                <p className="mt-3 text-sm text-[#333333]/80">{member.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {member.expertise.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#FFCC00] px-3 py-1 text-xs font-medium text-[#333333]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
