import localFont from "next/font/local"

import "./globals.css"
import { cn } from "@/lib/utils"
import NavBar from "@/components/navbar"
import Footer from "../components/ui/footer"
import { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Govardhan Katta — Web Developer & AI Automation Builder",
    template: "%s — Govardhan Katta",
  },
  description:
    "Freelance web developer building fast websites, web and mobile apps, and AI automations that help growing businesses win more customers and save time.",
  // Titles, descriptions and the preview image (app/opengraph-image.jpg) are
  // filled in per page.
  openGraph: { type: "website", siteName: "Govardhan Katta", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
}

const plusJakartaSans = localFont({
  src: "./fonts/PlusJakartaSans-VariableFont_wght.latin.woff2",
  variable: "--font-sans",
  weight: "200 800",
})

const jetBrainsMono = localFont({
  src: "./fonts/JetBrainsMono-VariableFont_wght.latin.woff2",
  variable: "--font-mono",
  weight: "100 800",
  // Only used for small labels: don't compete with the hero for bandwidth.
  preload: false,
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        plusJakartaSans.variable,
        jetBrainsMono.variable,
        "font-sans"
      )}
    >
      <body>
        <NavBar />
        {children}
        <Footer />
        {/* Only reports from Vercel; enable Web Analytics in the dashboard. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
