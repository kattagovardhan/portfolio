"use client"

import { useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react"
import { Instagram, Linkedin } from "reicon-react"
import { PersonalDetails, EmptyAnswers, Options } from "@/lib/constants"
import { Answers } from "@/lib/types"
import { defineStepper } from "@stepperize/react"
import { gsap, MOTION, prefersReducedMotion, useGSAP } from "@/lib/gsap"

const contactFlow = defineStepper([
  {
    id: "service",
    title: "What are you looking to build?",
    subtitle: "Pick the primary focus for your project",
  },
  {
    id: "stage",
    title: "Where is your project right now?",
    subtitle: "Helps me understand your starting point",
  },
  {
    id: "timeline",
    title: "What is your target timeline?",
    subtitle: "Rough estimate is completely fine",
  },
  {
    id: "budget",
    title: "What budget range are you considering?",
    subtitle: "Helps me suggest the right scope and approach",
  },
  {
    id: "connect",
    title: "Ready to connect",
    subtitle: "Your message is pre-filled. Pick where you want to chat",
  },
])

export default function Contact() {
  const stepper = contactFlow.useStepper()
  const [answers, setAnswers] = useState<Answers>(EmptyAnswers)
  const [copied, setCopied] = useState(false)
  const stepPanelRef = useRef<HTMLDivElement>(null)
  const lastStepIndex = useRef(stepper.index)

  // Soft crossfade between steps; skipped on mount and for reduced
  // motion. Animates the panel's direct children, never the option buttons
  // (they own CSS transitions).
  useGSAP(
    () => {
      if (lastStepIndex.current === stepper.index) return
      lastStepIndex.current = stepper.index
      if (prefersReducedMotion() || !stepPanelRef.current) return
      gsap.fromTo(
        stepPanelRef.current.children,
        { autoAlpha: 0, y: 8 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.4,
          ease: MOTION.ease,
          stagger: 0.05,
          clearProps: "transform",
        }
      )
    },
    { dependencies: [stepper.index], scope: stepPanelRef }
  )

  // Auto-advance when an option card is clicked
  const handleSelect = async (field: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [field]: value }))
    await stepper.next()
  }

  // Build the personalized outreach message from chosen options
  const generatedMessage = `Hi! I'm interested in building a ${answers.service}. Currently, it's ${answers.stage}, my target timeline is ${answers.timeline}, and my budget is ${answers.budget}. Would love to discuss how we can work together!`

  const encodedMessage = encodeURIComponent(generatedMessage)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  // Instagram & LinkedIn DMs don't support pre-filled text via URL parameters reliably,
  // so we copy the message to clipboard first and then open the profile/DM link.
  const handleSocialRedirect = async (
    platform: "whatsapp" | "linkedin" | "instagram"
  ) => {
    if (platform === "whatsapp") {
      window.open(
        `https://wa.me/${PersonalDetails.whatsappNumber}?text=${encodedMessage}`,
        "_blank",
        "noopener,noreferrer"
      )
      return
    }

    await copyToClipboard()

    const url =
      platform === "linkedin"
        ? `https://www.linkedin.com/in/${PersonalDetails.linkedinUsername}/`
        : `https://ig.me/m/${PersonalDetails.instagramUsername}`

    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleReset = () => {
    setAnswers(EmptyAnswers)
    setCopied(false)
    stepper.reset()
  }

  return (
    <section
      id="contact"
      className="w-full bg-background py-20 text-foreground sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20 lg:px-8">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span data-rule className="h-0.5 w-6 bg-primary" />
            <span className="font-mono text-xs font-bold tracking-[0.14em] text-primary uppercase">
              Get in touch
            </span>
          </div>
          <h2
            data-split
            className="max-w-xl font-sans text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl"
          >
            Let&apos;s build something{" "}
            <span className="text-primary">worth talking about.</span>
          </h2>
          <p
            data-reveal
            className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            Tell me a little about your project and I&apos;ll get back to you
            with the best way to move forward.
          </p>
          <div
            data-reveal
            className="mt-10 space-y-5 border-t border-border pt-7"
          >
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.12em] text-muted-foreground uppercase">
                Contact details
              </p>
              <p className="mt-2 text-lg font-semibold">
                {PersonalDetails.Name}
              </p>
            </div>
            <a
              href={"tel:" + PersonalDetails.whatsappNumber}
              className="group flex w-fit items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="size-4 text-primary" />
              <span>{PersonalDetails.phone}</span>
              <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
            <a
              href={"mailto:" + PersonalDetails.email}
              className="group flex w-fit items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4 text-primary" />
              <span>{PersonalDetails.email}</span>
              <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          </div>
          <div data-reveal className="mt-8 flex items-center gap-3">
            <a
              href={
                "https://www.linkedin.com/in/" +
                PersonalDetails.linkedinUsername +
                "/"
              }
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Linkedin className="size-4" />
            </a>
            <a
              href={"https://ig.me/m/" + PersonalDetails.instagramUsername}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Instagram className="size-4" />
            </a>
          </div>
        </div>

        <div
          data-reveal
          className="w-full rounded-2xl border border-border bg-background p-6 text-foreground shadow-sm sm:p-8"
        >
          {/* Top Progress Bar */}
          <div className="mb-8">
            <div className="mb-3 flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>
                Step {stepper.index + 1} of {stepper.steps.length}
              </span>
              {!stepper.isFirst && (
                <button
                  type="button"
                  onClick={() => stepper.prev()}
                  className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>
              )}
            </div>

            <div
              className="grid gap-2"
              style={{
                gridTemplateColumns: `repeat(${stepper.steps.length}, minmax(0, 1fr))`,
              }}
            >
              {stepper.steps.map((step, idx) => (
                <div
                  key={step.id}
                  className={`h-1.5 rounded-full transition-colors duration-300 ${
                    idx <= stepper.index ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </div>

          <div ref={stepPanelRef}>
            {/* Step Header */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {stepper.current.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {stepper.current.subtitle}
              </p>
            </div>

            {/* Step Content via Stepperize Exhaustive Matcher */}
            {stepper.match({
              service: () => (
                <OptionList
                  options={Options.service}
                  selected={answers.service}
                  onSelect={(val) => handleSelect("service", val)}
                />
              ),
              stage: () => (
                <OptionList
                  options={Options.stage}
                  selected={answers.stage}
                  onSelect={(val) => handleSelect("stage", val)}
                />
              ),
              timeline: () => (
                <OptionList
                  options={Options.timeline}
                  selected={answers.timeline}
                  onSelect={(val) => handleSelect("timeline", val)}
                />
              ),
              budget: () => (
                <OptionList
                  options={Options.budget}
                  selected={answers.budget}
                  onSelect={(val) => handleSelect("budget", val)}
                />
              ),
              connect: () => (
                <div className="space-y-6">
                  {/* Pre-built Message Preview Box */}
                  <div className="rounded-xl border border-border bg-muted p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                        Pre-built Message
                      </span>
                      <button
                        type="button"
                        onClick={copyToClipboard}
                        className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy text
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground">
                      {generatedMessage}
                    </p>
                  </div>

                  {/* Social Action Buttons */}
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => handleSocialRedirect("whatsapp")}
                      className="flex w-full items-center justify-center gap-2.5 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send directly on WhatsApp
                    </button>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleSocialRedirect("linkedin")}
                        className="flex items-center justify-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-muted"
                      >
                        <Linkedin className="h-4 w-4 text-primary" />
                        LinkedIn
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSocialRedirect("instagram")}
                        className="flex items-center justify-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-muted"
                      >
                        <Instagram className="h-4 w-4 text-foreground" />
                        Instagram
                      </button>
                    </div>

                    <p className="pt-1 text-center text-xs text-muted-foreground">
                      WhatsApp auto-fills the text. LinkedIn & Instagram copy it
                      to your clipboard so you can paste immediately.
                    </p>
                  </div>

                  {/* Start Over */}
                  <div className="border-t border-border pt-4 text-center">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Change my answers
                    </button>
                  </div>
                </div>
              ),
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

// Reusable Option Card List
function OptionList({
  options,
  selected,
  onSelect,
}: {
  options: { value: string; label: string }[]
  selected: string
  onSelect: (value: string) => void
}) {
  return (
    <div className="space-y-2.5">
      {options.map((opt) => {
        const isSelected = selected === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onSelect(opt.value)}
            className={`group flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
              isSelected
                ? "border-primary bg-primary/10"
                : "border-border bg-background hover:border-primary/60 hover:bg-muted"
            }`}
          >
            <span className="text-sm font-medium text-foreground">
              {opt.label}
            </span>
            <div
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                isSelected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border group-hover:border-primary"
              }`}
            >
              {isSelected && <Check className="h-3 w-3" />}
            </div>
          </button>
        )
      })}
    </div>
  )
}
