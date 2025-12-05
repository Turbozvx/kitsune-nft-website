"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Coins, Crown } from "lucide-react"

interface UtilityCard {
  icon: React.ReactNode
  title: string
  subtitle: string
  description: string
  items: string[]
  note: string
}

const utilityCards: UtilityCard[] = [
  {
    icon: <Coins className="w-8 h-8" />,
    title: "PASS COLLECTION UTILITY",
    subtitle: "(500 Supply → Your Key to the Kitsune World)",
    description: "Stake. Earn. Ascend.",
    items: [
      "Stake your Pass NFT to earn $KIT points",
      "Convert $KIT points to $KIT tokens after launch",
      "Guaranteed access to $KIT presale",
      "Free mint for Genesis Collection (2,222 supply)",
      "Exclusive whitelist opportunities for future drops",
      "Priority access to Kitsune Alpha & early announcements",
      "First access to community events and giveaways",
    ],
    note: "Pass holders are the foundation of the pack.",
  },
  {
    icon: <Crown className="w-8 h-8" />,
    title: "GENESIS COLLECTION UTILITY",
    subtitle: "(2,222 Supply → The Main Legend)",
    description: "Hold. Stake. Thrive.",
    items: [
      "Enhanced staking rewards with boosted $KIT earning rates",
      "Exclusive Genesis holder community events & experiences",
      "Regular airdrops and surprise rewards",
      "Priority whitelist access for high-profile collabs in the DAO",
      "Priority consideration for future expansions and utilities",
      "Exclusive Genesis holder channels and perks",
    ],
    note: "Genesis holders shape the future of the legend.",
  },
]

function UtilityCardComponent({
  card,
  index,
  isVisible,
}: {
  card: UtilityCard
  index: number
  isVisible: boolean
}) {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div
      className={`bg-[#12151a] border border-[#2a2f38] rounded-2xl p-6 md:p-8 hover:border-[#46D7C7]/30 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Icon */}
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#46D7C7]/10 text-[#46D7C7] mb-6">
        {card.icon}
      </div>

      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left md:cursor-default"
        aria-expanded={isExpanded}
      >
        <h3 className="font-serif text-xl md:text-2xl font-bold text-[#F8EFE2] mb-2">{card.title}</h3>
        <p className="text-[#bfc5c9] text-sm mb-4">{card.subtitle}</p>
        <p className="text-[#46D7C7] font-semibold italic mb-6">{card.description}</p>
      </button>

      {/* Content */}
      <div
        className={`transition-all duration-300 overflow-hidden ${
          isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 md:max-h-[500px] md:opacity-100"
        }`}
      >
        <ul className="space-y-3 mb-6">
          {card.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-[#bfc5c9]">
              <span className="text-[#46D7C7] mt-1">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-[#F8EFE2] italic text-sm border-t border-[#2a2f38] pt-4">{card.note}</p>
      </div>
    </div>
  )
}

export function UtilitySection() {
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
    <section id="utility" ref={sectionRef} className="relative py-24 md:py-32 bg-[#0b0d10]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#F8EFE2] mb-6">KITSUNE UTILITY</h2>
          <p className="text-[#bfc5c9] text-lg italic max-w-2xl mx-auto">
            Real benefits for real holders. Every tail unlocks a new chapter.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {utilityCards.map((card, index) => (
            <UtilityCardComponent key={card.title} card={card} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
