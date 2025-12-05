"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/home.png"
          alt="Kitsune - Nine-tailed fox in cyberpunk city"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d10] via-[#0b0d10]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10] via-transparent to-[#0b0d10]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-2xl">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#F8EFE2] leading-tight mb-6 text-balance">
              Every Tail Tells a Tale
            </h1>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-lg sm:text-xl text-[#bfc5c9] leading-relaxed mb-10 max-w-xl">
              Every tail tells a story. 9 tailed fox living in human form, each with their own legend to tell. Join the
              pack and own your legend.
            </p>
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <a
              href="https://linktr.ee/kitsune9t"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-[#46D7C7] text-[#46D7C7] font-semibold text-base hover:bg-[#46D7C7] hover:text-[#0b0d10] transition-all duration-300 hover:shadow-lg hover:shadow-[#46D7C7]/20"
            >
              Join the Pack
            </a>
            <a
              href="#roadmap"
              onClick={(e) => {
                e.preventDefault()
                const element = document.getElementById("roadmap")
                if (element) {
                  const offset = 80
                  const elementPosition = element.getBoundingClientRect().top
                  const offsetPosition = elementPosition + window.scrollY - offset
                  window.scrollTo({ top: offsetPosition, behavior: "smooth" })
                }
              }}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-[#2a2f38] text-[#bfc5c9] font-semibold text-base hover:border-[#46D7C7]/50 hover:text-[#F8EFE2] transition-all duration-300"
            >
              View Roadmap
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 rounded-full border-2 border-[#46D7C7]/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-[#46D7C7] animate-bounce" />
        </div>
      </div>
    </section>
  )
}
