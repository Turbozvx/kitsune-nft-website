"use client"

import { useEffect, useRef, useState } from "react"

interface RoadmapPhase {
  phase: string
  title: string
  subtitle: string
  description: string
  items: string[]
  note?: string
}

const roadmapData: RoadmapPhase[] = [
  {
    phase: "PHASE 1",
    title: "THE AWAKENING",
    subtitle: "(Foundation & Community Building)",
    description: "The legend begins. The pack gathers.",
    items: [
      "Launch X (Twitter)",
      "Website & brand reveal",
      "Community building initiatives",
      "Early marketing campaigns",
      "Strategic partnerships & bluechip collabs",
      "Whitelist & OG role campaigns",
      "Art sneak peeks & character reveals",
    ],
  },
  {
    phase: "PHASE 2",
    title: "THE PASS",
    subtitle: "(Pass Collection — 500 Supply)",
    description: "The chosen few receive their keys to the Kitsune world.",
    items: [
      "Pass Collection mint (500 supply)",
      "Staking system goes live",
      "$KIT point earning begins",
      "Pass holder exclusive benefits announced",
      "Partnership and investor preparation for token phase",
      "Token presale allowlist preparation",
    ],
  },
  {
    phase: "PHASE 3",
    title: "THE TOKEN RISES",
    subtitle: "($KIT Token Launch)",
    description: "The spirit awakens. $KIT enters the world.",
    items: [
      "Tokenomics structure reveal",
      "Telegram community launch",
      "Presale opens for early supporters",
      "Liquidity setup",
      "$KIT token launch (TGE)",
      "Airdrop for presale buyers",
      "Point-to-token conversion opens for Pass holders",
    ],
  },
  {
    phase: "PHASE 4",
    title: "GENESIS AWAKENS",
    subtitle: "(Genesis Collection — 2,222 Supply)",
    description: "The main collection arrives. Legends are born.",
    items: [
      "Genesis Collection marketing campaign",
      "Partnerships & collaborations",
      "Free mint for Pass holders",
      "Allowlist and public mint for community",
      "Community events & giveaways",
      "Airdrop rewards for holders",
      "Genesis staking with boosted rewards",
    ],
  },
  {
    phase: "PHASE 5",
    title: "THE LEGACY",
    subtitle: "(Expansion & Future Vision → Possibilities, Not Guarantees)",
    description: "The legend grows. The pack evolves.",
    items: [
      "DAO formation",
      "Cross-chain exploration",
      "Kitsune lore expansion",
      "Potential game development concepts",
      "Long-term community growth & utilities",
    ],
    note: "The journey continues...",
  },
]

function RoadmapCard({ phase, index, isVisible }: { phase: RoadmapPhase; index: number; isVisible: boolean }) {
  const isLeft = index % 2 === 0

  return (
    <div
      className={`relative flex items-start gap-4 md:gap-8 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline node - visible on mobile and desktop */}
      <div className="flex flex-col items-center z-10">
        <div className="w-4 h-4 rounded-full bg-[#46D7C7] shadow-lg shadow-[#46D7C7]/50" />
        <div className="w-0.5 h-full bg-[#2a2f38] absolute top-4" />
      </div>

      {/* Card */}
      <div
        className={`flex-1 bg-[#12151a] border border-[#2a2f38] rounded-xl p-6 md:p-8 hover:border-[#46D7C7]/30 transition-colors duration-300 ${
          isLeft ? "md:mr-0" : "md:ml-0"
        }`}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[#46D7C7] text-sm font-semibold tracking-wider">{phase.phase}</span>
        </div>
        <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#F8EFE2] mb-2">{phase.title}</h3>
        <p className="text-[#bfc5c9] text-sm mb-4">{phase.subtitle}</p>
        <p className="text-[#F8EFE2] font-medium italic mb-6">{phase.description}</p>
        <ul className="space-y-3">
          {phase.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-[#bfc5c9]">
              <span className="text-[#46D7C7] mt-1">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {phase.note && <p className="mt-6 text-[#46D7C7] italic text-sm">{phase.note}</p>}
      </div>
    </div>
  )
}

export function RoadmapSection() {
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
    <section id="roadmap" ref={sectionRef} className="relative py-24 md:py-32 bg-[#0b0d10]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#F8EFE2] mb-6">
            THE KITSUNE ROADMAP
          </h2>
          <p className="text-[#bfc5c9] text-lg italic max-w-2xl mx-auto">
            Every journey begins with a single tail. Follow the path as the legend unfolds, one phase at a time.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-2 md:left-2 top-0 bottom-0 w-0.5 bg-[#2a2f38]" />

          {/* Phases */}
          <div className="space-y-8 md:space-y-12">
            {roadmapData.map((phase, index) => (
              <RoadmapCard key={phase.phase} phase={phase} index={index} isVisible={isVisible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
