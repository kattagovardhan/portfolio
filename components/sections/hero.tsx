import { MoveUpRight } from "lucide-react"
import CTAButton from "../common/cta-button"
import HeroBackground from "../common/hero-background"
import { buttonVariants } from "../ui/button"
import Link from "next/link"
import { heroHighlights, SHOW_WORK } from "@/lib/constants"
import { cn } from "@/lib/utils"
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

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 pt-[42svh] pb-10 lg:justify-center lg:pt-28">
        <div className="flex max-w-xl flex-col gap-4 lg:max-w-lg">
          <p
            data-intro
            style={delay(100)}
            className="font-mono text-xs tracking-[0.12em] text-foreground/75 uppercase sm:text-sm sm:tracking-[0.2em]"
          >
            Web Developer & AI Automation Builder
          </p>
          <h1 className="font-sans text-3xl leading-10 font-semibold tracking-tight sm:text-4xl sm:leading-12">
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
            className="font-medium text-foreground/80"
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
            <Link
              href={SHOW_WORK ? "#work" : "/service"}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 rounded-full border-2 border-foreground/40 px-8"
              )}
            >
              {SHOW_WORK ? "View Work" : "View Services"}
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
