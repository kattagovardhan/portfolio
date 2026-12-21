import { ArrowUpRight } from "lucide-react"
import { AboutFacts, PersonalDetails } from "@/lib/constants"

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-background py-20 text-foreground sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span data-rule className="h-0.5 w-6 bg-primary" />
            <span className="font-mono text-xs font-bold tracking-[0.14em] text-primary uppercase">
              About
            </span>
          </div>
          <h2
            data-split
            className="max-w-xl font-sans text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl"
          >
            You work directly with{" "}
            <span className="text-primary">the person building it.</span>
          </h2>
        </div>

        <div>
          <div
            data-reveal
            className="max-w-xl space-y-4 text-base leading-relaxed text-foreground/75"
          >
            <p>
              I&apos;m {PersonalDetails.Name}, a Computer Science graduate and
              full-stack developer. I take products from idea to launch:
              designing the interface, building the backend and connecting the
              tools around it.
            </p>
            <p>
              There&apos;s no account manager in between. You explain the
              problem to me, and I&apos;m the one who plans it, writes the code
              and answers your messages.
            </p>
          </div>

          <dl
            data-reveal
            className="mt-10 divide-y divide-border border-y border-border"
          >
            {AboutFacts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <a
            data-reveal
            href={`https://github.com/${PersonalDetails.githubUsername}`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 py-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            See my code on GitHub
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
