"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

interface TeamMember {
  name: string
  role: string
  image: string
  twitter: string
}

const teamMembers: TeamMember[] = [
  {
    name: "Kyuubi",
    role: "Founder & Dev",
    image: "/images/team-founder.png",
    twitter: "https://x.com/Kyuubixt",
  },
  {
    name: "Turbo",
    role: "Marketing & Collab Lead",
    image: "/images/team-marketing-lead.jpg",
    twitter: "https://x.com/Turbo_zv",
  },
  {
    name: "Akashi",
    role: "SMM & Partnership Lead",
    image: "/images/team-smm-partnership.jpg",
    twitter: "https://x.com/Akashionchain",
  },
  {
    name: "Dam",
    role: "Advisor & Outreach Manager",
    image: "/images/team-advisor.png",
    twitter: "https://x.com/Dam_eth1",
  },
  {
    name: "Smart",
    role: "Social Media Manager",
    image: "/images/team-smm.jpg",
    twitter: "https://x.com/Smartmove0",
  },
  {
    name: "Drego",
    role: "Collab Manager",
    image: "/images/team-collab-manager-1.jpg",
    twitter: "https://x.com/Drego3722",
  },
  {
    name: "Adeniyi",
    role: "Collab Manager",
    image: "/images/team-collab-manager-2.png",
    twitter: "https://x.com/AdeniyiUmar3",
  },
  {
    name: "SH",
    role: "Artist",
    image: "/images/team-artist.jpg",
    twitter: "https://x.com/SHNFT4",
  },
]

function TeamCard({ member, index, isVisible }: { member: TeamMember; index: number; isVisible: boolean }) {
  return (
    <a
      href={member.twitter}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      aria-label={`Visit ${member.role}'s Twitter profile`}
    >
      <div className="relative flex flex-col items-center">
        {/* X/Twitter icon */}
        <div className="absolute -top-2 -right-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-[#0b0d10] rounded-full p-2 shadow-lg">
            <svg className="w-5 h-5 text-[#F8EFE2]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>
        </div>

        {/* Avatar */}
        <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-[#2a2f38] group-hover:border-[#46D7C7] transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-[#46D7C7]/20">
          <Image
            src={member.image || "/placeholder.svg"}
            alt={`${member.role} team member`}
            fill
            className="object-cover"
            loading="lazy"
          />
        </div>

        {/* Role */}
        <p className="mt-4 text-[#F8EFE2] font-medium text-center group-hover:text-[#46D7C7] transition-colors">
          {member.role}
        </p>
      </div>
    </a>
  )
}

export function TeamSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="team" ref={sectionRef} className="relative py-24 md:py-32 bg-[#0b0d10]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#F8EFE2] mb-6">THE PACK</h2>
          <p className="text-[#bfc5c9] text-lg max-w-2xl mx-auto">
            Meet the legends behind Kitsune. Click to connect on X.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12">
          {teamMembers.map((member, index) => (
            <TeamCard key={member.twitter} member={member} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
