"use client"

import { useEffect, useState } from "react"

import { PersonalDetails } from "@/lib/constants"

const MINIMUM_LOADING_TIME = 1000

export default function InitialLoader() {
  const [isLeaving, setIsLeaving] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const startedAt = performance.now()
    let animationFrame: number | undefined
    let dismissTimeout: number | undefined

    const updateProgress = (now: number) => {
      const nextProgress = Math.min(
        100,
        Math.round(((now - startedAt) / MINIMUM_LOADING_TIME) * 100),
      )

      setProgress(nextProgress)

      if (nextProgress < 100) {
        animationFrame = window.requestAnimationFrame(updateProgress)
      }
    }

    const dismiss = () => {
      const elapsed = performance.now() - startedAt
      dismissTimeout = window.setTimeout(
        () => {
          setProgress(100)
          setIsLeaving(true)
        },
        Math.max(0, MINIMUM_LOADING_TIME - elapsed),
      )
    }

    animationFrame = window.requestAnimationFrame(updateProgress)

    if (document.readyState === "complete") {
      dismiss()
    } else {
      window.addEventListener("load", dismiss, { once: true })
    }

    return () => {
      window.removeEventListener("load", dismiss)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
      if (dismissTimeout) window.clearTimeout(dismissTimeout)
    }
  }, [])

  return (
    <div
      className={`fixed inset-0 z-100 grid place-items-center overflow-hidden bg-background text-foreground transition-[opacity,visibility] duration-700 ease-out motion-reduce:transition-none ${
        isLeaving ? "invisible pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden={isLeaving}
    >
      <div className="absolute -top-64 -left-48 size-112 rounded-full bg-primary/15 blur-3xl motion-safe:animate-pulse" />
      <div className="absolute -right-56 -bottom-72 size-112 rounded-full bg-primary/10 blur-3xl motion-safe:animate-pulse" />

      <div className="relative flex w-[min(22rem,calc(100vw-3rem))] flex-col items-center">
        <div className="relative mb-6 grid size-16 place-items-center" aria-hidden="true">
          <div className="absolute inset-0 rounded-full border-2 border-muted border-t-primary motion-safe:animate-spin" />
          <div className="flex h-7 items-end gap-1">
            <span className="h-3 w-1.5 rounded-full bg-primary/70 motion-safe:animate-pulse" />
            <span className="h-7 w-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
            <span className="h-4 w-1.5 rounded-full bg-primary/80 motion-safe:animate-pulse" />
          </div>
        </div>
        <p className="text-[1.375rem] font-bold tracking-[-0.045em]">
          {PersonalDetails.Name}
        </p>
        <p className="mt-2 font-mono text-[0.65rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          Preparing the experience
        </p>
        <div className="mt-10 flex w-full items-center gap-3">
          <div
            className="h-0.5 flex-1 overflow-hidden rounded-full bg-muted"
            aria-label={`Loading ${progress}%`}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={progress}
            role="progressbar"
          >
            <span
              className="block h-full w-full origin-left bg-primary transition-transform duration-75 ease-linear motion-reduce:transition-none"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <span className="w-11 text-right font-mono text-xs font-semibold tabular-nums text-primary">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>
      </div>
    </div>
  )
}
