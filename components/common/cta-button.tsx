import type { CTAButtonType } from "@/lib/types"
import { cn } from "@/lib/utils"
import { buttonVariants } from "../ui/button"
import Link from "next/link"

export default function CTAButton({
  text,
  icon: Icon,
  variant,
}: CTAButtonType) {
  const isCircle = variant === "circle"

  return (
    <Link
      href="/#contact"
      className={cn(
        buttonVariants(),
        "group flex h-12 w-fit items-center justify-between gap-5 rounded-full bg-primary pr-1.5 pl-6 text-background hover:bg-primary/90"
      )}
    >
      <span className="text-sm font-semibold tracking-tight">{text}</span>

      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-ui ${
          isCircle
            ? "bg-background text-foreground group-hover:rotate-45"
            : "bg-background/15 text-background group-hover:translate-x-1"
        } `}
      >
        <Icon size={19} strokeWidth={1.8} />
      </span>
    </Link>
  )
}
