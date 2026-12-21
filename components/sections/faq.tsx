import { Plus } from "lucide-react"
import { Faqs } from "@/lib/constants"

// Native <details>, so it works without JavaScript. The shared `name` keeps
// one answer open at a time.
export default function Faq() {
  return (
    <section
      id="faq"
      className="w-full bg-background py-20 text-foreground sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-28">
          <div className="mb-6 flex items-center gap-3">
            <span data-rule className="h-0.5 w-6 bg-primary" />
            <span className="font-mono text-xs font-bold tracking-[0.14em] text-primary uppercase">
              FAQ
            </span>
          </div>
          <h2
            data-split
            className="max-w-md font-sans text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl"
          >
            Before we <span className="text-primary">start.</span>
          </h2>
          <p
            data-reveal
            className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground"
          >
            How payment, timelines and support work when you hire me.
          </p>
        </div>

        <div data-reveal className="border-t border-border">
          {Faqs.map((faq) => (
            <details
              key={faq.question}
              name="faq"
              className="group border-b border-border"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-semibold transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:text-lg [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary transition-transform duration-200 ease-ui group-open:rotate-45"
                />
              </summary>
              <p className="max-w-xl pr-10 pb-6 text-base leading-relaxed text-foreground/75">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
