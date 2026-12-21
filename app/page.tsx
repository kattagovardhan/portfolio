import type { Metadata } from "next"
import Hero from "@/components/sections/hero"
import ProblemStatement from "@/components/sections/problem-statement"
import HowIWorkSection from "@/components/sections/how-i-work"
import SelectedWork from "@/components/sections/selected-work"
import Services from "@/components/sections/services"
import About from "@/components/sections/about"
import Faq from "@/components/sections/faq"
import Contact from "@/components/sections/contact"
import PageMotion from "@/components/common/page-motion"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function Page() {
  return (
    <PageMotion>
      <Hero />
      <ProblemStatement />
      <Services />
      <HowIWorkSection />
      <SelectedWork />
      <About />
      <Faq />
      <Contact />
    </PageMotion>
  )
}
