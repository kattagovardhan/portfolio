import type { CTAButtonType } from "@/lib/types"
import { Button } from "../ui/button"
import Link from "next/link"

export default function CTAButton({
  text,
  icon: Icon,
  variant,
}: CTAButtonType) {
  const isCircle = variant === "circle"

  return (
    <Link href={"#contact"}>
      <Button className="group flex h-12 items-center justify-between gap-5 rounded-full bg-primary pr-1.5 pl-6 text-background transition-all duration-300 hover:bg-primary/90">
        <span className="text-sm font-semibold tracking-tight">{text}</span>

        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-out ${
            isCircle
              ? "bg-background text-foreground group-hover:rotate-45"
              : "bg-background/15 text-background group-hover:translate-x-1"
          } `}
        >
          <Icon
            size={19}
            strokeWidth={1.8}
            className="transition-transform duration-300"
          />
        </span>
      </Button>
    </Link>
  )
}
