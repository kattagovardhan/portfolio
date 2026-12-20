"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { selectedProjects } from "@/lib/constants"
import {
  gsap,
  MOTION,
  prefersReducedMotion,
  scrollToTarget,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap"

function ProjectPreview({
  project,
}: {
  project: (typeof selectedProjects)[number]
}) {
  return (
    <div className="relative aspect-16/10 overflow-hidden border border-foreground/10 bg-muted shadow-[0_24px_70px_-35px_color-mix(in_oklch,var(--foreground)_45%,transparent)] sm:aspect-video">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 92vw, 54vw"
        />
      ) : (
        <div className="flex h-full flex-col bg-background">
          <div className="flex h-9 items-center gap-2 border-b border-foreground/10 px-4">
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="size-2 rounded-full bg-foreground/20" />
            <span className="ml-3 h-2 w-1/3 bg-foreground/10" />
          </div>
          <div className="grid flex-1 grid-cols-[1.05fr_0.95fr] gap-6 p-6 sm:gap-10 sm:p-10">
            <div className="flex flex-col justify-center">
              <span className="mb-5 h-2 w-14 bg-primary/70" />
              <div className="h-5 w-4/5 bg-foreground/80 sm:h-7" />
              <div className="mt-3 h-5 w-3/5 bg-foreground/15 sm:h-7" />
              <div className="mt-8 h-9 w-28 bg-foreground/10" />
            </div>
            <div className="self-center border border-foreground/10 bg-muted p-3 sm:p-5">
              <div className="h-24 w-full bg-primary/15 sm:h-40" />
              <div className="mt-3 h-2 w-2/3 bg-foreground/15" />
              <div className="mt-2 h-2 w-1/2 bg-foreground/10" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  // activeIndex follows the scroll position and drives the project list;
  // shownIndex is the card on screen, which swaps after its exit animation.
  const [activeIndex, setActiveIndex] = useState(0)
  const [shownIndex, setShownIndex] = useState(0)
  const activeRef = useRef(0)
  const shownRef = useRef(0)

  useGSAP(
    (_context, contextSafe) => {
      // Exit the current card, then swap. Reduced motion swaps instantly.
      const swapTo = contextSafe!((next: number) => {
        setActiveIndex(next)
        const card = cardRef.current
        if (!card || prefersReducedMotion()) {
          setShownIndex(next)
          return
        }
        if (next === shownRef.current) {
          // Scrolled back before the exit finished: bring the card back.
          gsap.to(card, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.2,
            ease: MOTION.ease,
            overwrite: true,
          })
          return
        }
        gsap.to(card, {
          autoAlpha: 0,
          y: -8,
          duration: 0.15,
          ease: MOTION.ease,
          overwrite: true,
          onComplete: () => setShownIndex(next),
        })
      })

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const next = Math.min(
            selectedProjects.length - 1,
            Math.floor(self.progress * selectedProjects.length)
          )
          if (next === activeRef.current) return
          activeRef.current = next
          swapTo(next)
        },
      })
    },
    { scope: sectionRef }
  )

  // Enter the newly shown card.
  useGSAP(
    () => {
      if (shownIndex === shownRef.current) return
      shownRef.current = shownIndex
      if (prefersReducedMotion() || !cardRef.current) return
      gsap.fromTo(
        cardRef.current,
        { autoAlpha: 0, y: 12, scale: 0.985 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: MOTION.ease,
          overwrite: true,
          clearProps: "transform",
        }
      )
    },
    { dependencies: [shownIndex], scope: sectionRef }
  )

  const project = selectedProjects[shownIndex]
  const goToProject = (index: number) => {
    const section = sectionRef.current
    if (!section) return
    const distance = section.offsetHeight - window.innerHeight
    scrollToTarget(
      section.offsetTop + (distance * index) / selectedProjects.length + 2,
      0.8
    )
  }

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-background"
      style={{ minHeight: `${selectedProjects.length * 100}vh` }}
    >
      <div className="sticky top-0 flex min-h-screen items-center py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 lg:grid-cols-[0.72fr_1.55fr_0.7fr] lg:items-center lg:gap-14">
          <div className="self-center">
            <p className="mb-5 flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.24em] text-primary uppercase">
              <span data-rule className="h-px w-6 bg-primary" />
              Selected Work
            </p>
            <h2
              data-split
              className="max-w-sm font-sans text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl"
            >
              Real solutions for{" "}
              <span className="text-primary">real businesses</span>.
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-sm text-sm leading-6 text-muted-foreground sm:text-base"
            >
              A selection of projects that showcase how I transform ideas into
              thoughtful websites, custom applications, and digital experiences.
            </p>
            <Link
              href="/work"
              data-reveal
              className="group mt-8 inline-flex items-center gap-3 pb-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Button className={"h-12 px-8"}>
                See All Work{" "}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </Link>
          </div>

          {/* The page reveal animates this wrapper; the card swap animates
              the inner card, so the two never share an element. */}
          <div data-reveal className="min-w-0">
            <div ref={cardRef}>
              <ProjectPreview project={project} />
              <div className="mt-7 grid gap-5 border-t border-foreground/10 pt-5 sm:grid-cols-[1fr_auto] sm:items-start">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                    {project.shortDescription}
                  </p>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
                  {project.technologies.map((tech) => (
                    <Badge variant={"secondary"} key={tech}>
                      {tech}
                    </Badge>
                  ))}
                  <Button variant={"outline"}>
                    <Link
                      href={project.caseStudyUrl ?? "/work"}
                      className="flex items-center gap-1 text-sm font-medium hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      View project <ExternalLink className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
              <p className="sr-only">{project.detailedDescription}</p>
            </div>
          </div>

          <nav
            aria-label="Selected projects"
            className="self-center border-l border-foreground/10 pl-5"
          >
            <ol className="flex flex-col gap-5">
              {selectedProjects.map((item, index) => {
                const active = index === activeIndex
                return (
                  <li key={item.id} data-reveal>
                    <button
                      type="button"
                      onClick={() => goToProject(index)}
                      aria-current={active ? "step" : undefined}
                      className="group relative w-full text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      <span
                        className={`absolute top-1.5 left-[-1.35rem] h-1.5 w-1.5 rounded-full transition ${active ? "scale-125 bg-primary" : "bg-foreground/20 group-hover:bg-foreground/50"}`}
                      />
                      <span
                        className={`block font-mono text-xs font-medium tracking-wider ${active ? "text-primary" : "text-muted-foreground"}`}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={`mt-1 block text-base transition-colors ${active ? "font-semibold text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}
                      >
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {item.category}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  )
}
