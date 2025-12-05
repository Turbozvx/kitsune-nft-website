"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div
            className={`order-2 lg:order-1 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#F8EFE2] mb-8">Kitsune</h2>
            <div className="space-y-6 text-[#bfc5c9] leading-relaxed">
              <p>
                In Japanese mythology, the kitsune are nine-tailed fox spirits - shapeshifters who bridge the ancient
                and modern worlds. Inspired by Azuki&apos;s art style and the legendary nine-tailed fox from Naruto,
                Kitsune brings this folklore to life on the Base blockchain.
              </p>
              <p>
                Our journey begins with the{" "}
                <span className="text-[#F8EFE2] font-semibold">Pass Collection (500 supply)</span> → exclusive NFTs that
                unlock staking rewards. Pass holders earn{" "}
                <span className="text-[#46D7C7] font-semibold">$KIT points</span>, which convert to our native token
                when it launches. This is your early access to the Kitsune ecosystem.
              </p>
              <p>
                Next, we launch <span className="text-[#46D7C7] font-semibold">$KIT</span>, our community token. Presale
                supporters and Pass holders receive airdrops, rewarding those who believed from the start.
              </p>
              <p>
                Finally, the <span className="text-[#F8EFE2] font-semibold">Genesis Collection (2,222 supply)</span>{" "}
                arrives → our main collection where the legend truly begins. Pass holders mint for free. Genesis holders
                unlock enhanced staking, future utilities, and become core members of the pack.
              </p>
              <p className="text-[#F8EFE2] font-medium italic">Every tail tells a tale. Join us and own your legend.</p>
            </div>
          </div>

          {/* Image */}
          <div
            className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
            }`}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-[#46D7C7]/10">
              <Image
                src="/images/about-image.png"
                alt="Kitsune character with teal spirit flames and torii gates"
                fill
                className="object-cover"
                loading="lazy"
              />
              {/* Subtle glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10]/50 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
