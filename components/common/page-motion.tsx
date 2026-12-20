"use client"

import { useRef } from "react"
import { usePageMotion } from "@/hooks/use-page-motion"

// Client boundary for the landing page: sections stay Server Components and
// opt into motion with data attributes (see hooks/use-page-motion.ts).
export default function PageMotion({
  children,
}: {
  children: React.ReactNode
}) {
  const scope = useRef<HTMLElement>(null)
  usePageMotion(scope)

  return <main ref={scope}>{children}</main>
}
