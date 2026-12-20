import { SolutionItem } from "@/lib/constants"

export default function Solution() {
  return (
    <section id="solution" className="flex min-h-screen items-center">
      <div className="mx-auto max-w-6xl px-6">
        {/* Eyebrow + Short Accent Rule */}
        <div className="mb-4 flex items-center gap-3">
          <span data-rule className="h-0.5 w-6 bg-primary" />
          <span className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
            The Solution
          </span>
        </div>

        {/* Headline */}
        <h2
          data-split
          className="max-w-2xl font-sans text-4xl leading-12 font-semibold tracking-tight text-foreground sm:text-5xl"
        >
          I can help you overcome these{" "}
          <span className="text-primary">challenges.</span>
        </h2>

        {/* 5-Column Solution Strip */}
        <div className="mt-14 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {SolutionItem.map((item) => (
            <div key={item.num} data-reveal>
              <div className="bg-linear-to-b from-primary via-primary/70 to-primary-foreground bg-clip-text font-mono text-6xl font-extrabold tracking-tight text-transparent select-none sm:text-7xl">
                {item.num}
              </div>

              <h3 className="mt-3 text-xl font-bold text-foreground">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
