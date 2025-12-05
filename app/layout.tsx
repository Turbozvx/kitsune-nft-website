import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Kitsune — Every Tail Tells a Tale",
  description:
    "Kitsune — A story-driven NFT universe on Base. Pass collection, $KIT token, Genesis collection and community utilities.",
  generator: "v0.app",
  keywords: ["NFT", "Kitsune", "Base blockchain", "crypto", "nine-tailed fox", "$KIT token"],
  authors: [{ name: "Kitsune" }],
  openGraph: {
    title: "Kitsune — Every Tail Tells a Tale",
    description:
      "Kitsune — A story-driven NFT universe on Base. Pass collection, $KIT token, Genesis collection and community utilities.",
    url: "https://kitsune.example",
    siteName: "Kitsune",
    images: [
      {
        url: "/images/home.png",
        width: 1200,
        height: 628,
        alt: "Kitsune - Nine-tailed fox NFT project",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kitsune — Every Tail Tells a Tale",
    description:
      "Kitsune — A story-driven NFT universe on Base. Pass collection, $KIT token, Genesis collection and community utilities.",
    images: ["/images/home.png"],
    creator: "@Kitsune9T_",
  },
  icons: {
    icon: [
      {
        url: "/images/favicon.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: "/images/favicon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#0b0d10",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased bg-[#0b0d10] text-[#bfc5c9]">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
