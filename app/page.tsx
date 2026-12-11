import Hero from "@/components/sections/hero"
import ProblemStatement from "@/components/sections/problem-statement"
import Solution from "@/components/sections/solution"
import HowIWorkSection from "@/components/sections/how-i-work"
import SelectedWork from "@/components/sections/selected-work"
import Services from "@/components/sections/services"
import Contact from "@/components/sections/contact"

export default function Page() {  
  return (
    <main>
      <Hero />
      <ProblemStatement />
      <Solution />
      <HowIWorkSection />
      <SelectedWork />
      <Services />
      <Contact />
    </main>
  )
}
