import type { Metadata } from "next"
import Link from "next/link"
import { Check, MoveUpRight } from "lucide-react"
import CTAButton from "@/components/common/cta-button"
import PageMotion from "@/components/common/page-motion"
import { Service } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Website, App and AI Automation Pricing",
  description:
    "Landing pages, websites, apps, AI automation and maintenance for growing businesses. See what's included, how long each takes and where prices start.",
  alternates: { canonical: "/service" },
}

export default function ServicePage() {
  return (
    <PageMotion>
      <header className="mx-auto max-w-7xl px-6 pt-36 pb-14 sm:pt-44 lg:px-8">
        <h1
          data-intro
          className="max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-6xl"
        >
          Services and <span className="text-primary">pricing.</span>
        </h1>
        <p
          data-intro
          className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
        >
          What each service includes, how long it usually takes and where prices
          start. You get a fixed quote before any work begins.
        </p>
      </header>

      {Service.map((service) => (
        <section
          key={service.slug}
          id={service.slug}
          className="mx-auto max-w-7xl px-6 lg:px-8"
        >
          <div className="grid gap-8 border-t border-border py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr_0.7fr] lg:gap-14">
            <div data-reveal>
              <service.icon
                aria-hidden="true"
                className="size-8 text-primary"
                strokeWidth={1.75}
              />
              <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-foreground/75">
                {service.description}
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                {service.goodFor}
              </p>
            </div>

            <div data-reveal>
              <h3 className="text-sm text-muted-foreground">
                What&apos;s included
              </h3>
              <ul className="mt-4 space-y-3 text-base">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-primary"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <dl
              data-reveal
              className="flex flex-wrap gap-x-12 gap-y-6 lg:flex-col"
            >
              <div>
                <dt className="text-sm text-muted-foreground">Price</dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight">
                  {service.price}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Timeline</dt>
                <dd className="mt-1 text-base font-medium">
                  {service.timeline}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div
          data-reveal
          className="rounded-3xl border border-primary/15 bg-primary/6 px-6 py-12 sm:px-12 sm:py-16"
        >
          <h2 className="max-w-lg text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl">
            Not sure which one you need?
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-foreground/75">
            Tell me what you want to achieve and I&apos;ll suggest the simplest
            option. For payment, revisions and support, see the{" "}
            <Link
              href="/#faq"
              className="font-medium text-primary underline underline-offset-4"
            >
              FAQ
            </Link>
            .
          </p>
          <div className="mt-8">
            <CTAButton
              text="Start a Project"
              variant="circle"
              icon={MoveUpRight}
            />
          </div>
        </div>
      </section>
    </PageMotion>
  )
}
