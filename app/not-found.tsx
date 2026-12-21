import type { Metadata } from "next"
import Link from "next/link"
import CTAButton from "@/components/common/cta-button"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MoveUpRight } from "lucide-react"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-center px-6 pt-32 pb-20 lg:px-8">
      <p className="font-mono text-sm font-semibold text-primary">404</p>
      <h1 className="mt-4 max-w-xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
        The link may be old or mistyped. You can go back to the home page, or
        tell me what you were looking for.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <CTAButton text="Get in Touch" variant="circle" icon={MoveUpRight} />
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-12 rounded-full border-2 border-foreground/40 px-8"
          )}
        >
          Back to home
        </Link>
      </div>
    </main>
  )
}
