import React from 'react'
import { motion } from "motion/react"
import { PROCESS_STEPS } from '@/lib/constants';
export default function ProcessSteps({ step, index }: { step: (typeof PROCESS_STEPS)[number]; index: number }) {
  const Icon = step.icon
  return (
    <motion.li className="relative flex gap-4 sm:gap-5" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-background text-primary sm:size-14"><Icon aria-hidden="true" className="size-5 sm:size-6" strokeWidth={1.6} /></div>
      <div className="pt-0.5"><p className="text-xs font-semibold tracking-[0.16em] text-primary">{step.number}</p><h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground sm:text-xl">{step.title}</h3><p className="mt-1.5 max-w-md text-sm leading-6 text-muted-foreground sm:text-[0.95rem]">{step.description}</p></div>
    </motion.li>
  )
}

