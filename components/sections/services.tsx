import { Highlights, Service } from "@/lib/constants"
import { Database, Nextjs, Nodejs, React, Typescript } from "reicon-react"

export default function Services() {
  return (
    <section className="w-full bg-background py-16 text-foreground md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="flex flex-col lg:col-span-4">
            <div className="mb-6 flex items-center gap-3">
              <span data-rule className="h-0.5 w-6 bg-primary" />
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-primary uppercase">
                Services
              </span>
            </div>
            <h2
              data-split
              className="font-sans text-4xl leading-[1.1] font-bold tracking-tight text-foreground sm:text-[2.75rem]"
            >
              What I can
              <br />
              build for you
            </h2>
            <p
              data-reveal
              className="mt-5 max-w-sm text-base leading-relaxed text-foreground/65"
            >
              From high-converting websites to smart automation, I build
              practical digital solutions that help your business grow.
            </p>
            <ul className="mt-8 flex flex-col gap-3">
              {Highlights.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  data-reveal
                  className="flex items-center gap-3.5 rounded-full bg-primary/6 px-4 py-3 text-sm font-medium text-foreground"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-primary"
                    strokeWidth={2.2}
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-10">
              <p className="mb-3.5 font-mono text-sm font-bold tracking-[0.12em] text-foreground/75 uppercase">
                Tech I work with
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <Nextjs className="flex size-8 items-center justify-center" />
                <React
                  color="#087ea4"
                  className="flex size-8 items-center justify-center"
                />
                <Typescript
                  color="#3178C6"
                  className="flex size-8 items-center justify-center"
                />
                <Nodejs
                  color="#336633"
                  className="flex size-8 items-center justify-center rounded-xl"
                />
                <Database
                  color="#585858"
                  className="flex size-8 items-center justify-center rounded-xl"
                />
              </div>
            </div>
          </div>
          {/* Right Column */}
          <div className="relative overflow-hidden rounded-3xl border border-primary/15 bg-background p-6 sm:p-8 lg:col-span-8 lg:p-10">
            {/* Subtle Architectural Grid Lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              {/* Vertical lines */}
              <div className="absolute inset-y-0 left-[29%] hidden w-px bg-primary/8 lg:block" />
              <div className="absolute inset-y-0 left-[68%] hidden w-px bg-primary/8 lg:block" />
              {/* Horizontal lines */}
              <div className="absolute inset-x-0 top-[26%] hidden h-px bg-primary/8 lg:block" />
              <div className="absolute inset-x-0 top-[53%] hidden h-px bg-primary/8 lg:block" />
              <div className="absolute inset-x-0 top-[76%] hidden h-px bg-primary/8 lg:block" />
            </div>

            {/* 3-Column Bento Grid */}
            <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {/* Cell 1: Section Headline */}
              <div
                data-reveal
                className="flex items-center py-4 md:col-span-2 lg:col-span-1 lg:pr-2"
              >
                <h3 className="text-2xl leading-snug font-bold tracking-tight text-foreground sm:text-[1.75rem]">
                  Solutions tailored to your{" "}
                  <span className="text-primary">business goals.</span>
                </h3>
              </div>

              {Service.map((service) => (
                <div
                  key={service.title}
                  data-reveal
                  className="group flex flex-col justify-between rounded-2xl border border-primary/15 bg-background p-6 text-foreground shadow-xs transition-[translate,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md hover:shadow-primary/5"
                >
                  <div>
                    <service.icon
                      className="mb-5 h-7 w-7 text-primary"
                      strokeWidth={1.75}
                    />

                    <h4 className="text-lg leading-snug font-bold tracking-tight">
                      {service.title}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-foreground/65">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
