import { MoveUpRight } from "lucide-react"
import CTAButton from "../common/cta-button"
import HeroBackground from "../common/hero-background"
import { Button } from "../ui/button"
import Link from "next/link"
import { heroHighlights } from "@/lib/constants"
import { Fragment, type CSSProperties } from "react"

// Intro delay for a [data-intro] element (see globals.css).
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties

// Headline words, server-rendered into masks so the CSS intro can rise them
// word by word from first paint with no JavaScript.
const HEADLINE: { text: string; primary?: boolean; after?: string }[] = [
  { text: "Websites," },
  { text: "Web" },
  { text: "&" },
  { text: "Mobile" },
  { text: "Applications," },
  { text: "AI" },
  { text: "Automations" },
  { text: "for" },
  { text: "Growing", primary: true },
  { text: "Businesses", primary: true, after: "." },
]

export default function Hero() {
  return (
    <section className="min-h-screen w-full overflow-hidden">
      <HeroBackground />

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-28 pb-10">
        <div className="flex max-w-xl flex-col gap-4">
          <p
            data-intro
            style={delay(100)}
            className="font-mono text-sm tracking-[0.3em] text-foreground/40 uppercase"
          >
            Web Developer & AI Automation Builder
          </p>
          <h1 className="font-sans text-4xl leading-12 font-semibold tracking-tight">
            {HEADLINE.map((word, i) => (
              <Fragment key={word.text}>
                <span className="intro-word-mask">
                  <span
                    className="intro-word"
                    style={{ "--i": i } as CSSProperties}
                  >
                    {word.primary ? (
                      <span className="text-primary">{word.text}</span>
                    ) : (
                      word.text
                    )}
                    {word.after}
                  </span>
                </span>
                {i < HEADLINE.length - 1 && " "}
              </Fragment>
            ))}
          </h1>
          <p
            data-intro
            style={delay(380)}
            className="font-semibold text-foreground/40"
          >
            I design and develop high-performing digital solutions that help
            businesses establish their online presence, streamline operations
            and grow.
          </p>
          <div data-intro style={delay(480)} className="flex gap-4">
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
            data-intro
            style={delay(560)}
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
        </div>
      </div>
    </section>
  )
}
