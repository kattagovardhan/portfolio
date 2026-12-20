import { MoveUpRight } from "lucide-react"
import CTAButton from "../common/cta-button"
import HeroBackground from "../common/hero-background"
import HeroReveal from "../common/hero-reveal"
import { Button } from "../ui/button"
import Link from "next/link"
import { heroHighlights } from "@/lib/constants"

export default function Hero() {
  return (
    <section className="min-h-screen w-full overflow-hidden">
      <HeroBackground />

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center pt-28 pb-10">
        <HeroReveal className="flex max-w-xl flex-col gap-4">
          <p
            data-hero-reveal
            className="font-mono text-sm tracking-[0.3em] text-foreground/40 uppercase"
          >
            Web Developer & AI Automation Builder
          </p>
          <h1
            data-hero-reveal
            className="font-sans text-4xl leading-12 font-semibold tracking-tight"
          >
            Websites, Web & Mobile Applications, AI Automations for{" "}
            <span className="text-primary">Growing Businesses</span>.
          </h1>
          <p data-hero-reveal className="font-semibold text-foreground/40">
            I design and Develop high-performing digital solutions that help
            businesses establish their online presence, streamline operations
            and grow.
          </p>
          <div data-hero-reveal className="flex gap-4">
            <CTAButton
              text="Start a Project"
              variant="circle"
              icon={MoveUpRight}
            />
            <Link href={"#work"}>
              <Button
                variant={"outline"}
                className={
                  "h-12 rounded-full border-2 border-foreground/40 px-8"
                }
              >
                View Work
              </Button>
            </Link>
          </div>
          <div
            data-hero-reveal
            className="flex w-fit items-center divide-x divide-foreground/20"
          >
            {heroHighlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center gap-2 px-4 py-1 text-center first:pl-0 last:pr-0 sm:px-6"
              >
                <Icon className="size-5 text-primary" />
                <p className="text-xs font-medium sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </HeroReveal>
      </div>
    </section>
  )
}
