import localFont from "next/font/local"

import "./globals.css"
import { cn } from "@/lib/utils"
import NavBar from "@/components/navbar"
import Footer from "../components/ui/footer"
import InitialLoader from "@/components/initial-loader"

const plusJakartaSans = localFont({
  src: "./fonts/PlusJakartaSans-VariableFont_wght.ttf",
  variable: "--font-sans",
  weight: "200 800",
})

const jetBrainsMono = localFont({
  src: "./fonts/JetBrainsMono-VariableFont_wght.ttf",
  variable: "--font-mono",
  weight: "100 800",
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
        <InitialLoader />
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
