"use client"

import { motion, useReducedMotion } from "motion/react"
import ProcessCircle from "../common/process-circle"
import { PROCESS_STEPS } from "@/lib/constants"
import ProcessSteps from "../common/process-steps"



export default function HowIWorkSection() {
  const reduceMotion = useReducedMotion()
  return (
    <section
      id="how-i-work"
      className="overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <ProcessCircle />
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-7 bottom-7 left-6 w-px bg-foreground/15 sm:left-7"
          />
          <motion.ol
            className="flex flex-col gap-9 sm:gap-10"
            initial={reduceMotion ? false : undefined}
            aria-label="Development process"
          >
            {PROCESS_STEPS.map((step, index) => (
              <ProcessSteps key={step.number} step={step} index={index} />
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
