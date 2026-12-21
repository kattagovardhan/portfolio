import { ArrowUpRight, Mail, Phone } from "lucide-react"
import { Instagram, Linkedin } from "reicon-react"
import { PersonalDetails } from "@/lib/constants"
import ContactForm from "./contact-form"

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full bg-background py-20 text-foreground sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20 lg:px-8">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span data-rule className="h-0.5 w-6 bg-primary" />
            <span className="font-mono text-xs font-bold tracking-[0.14em] text-primary uppercase">
              Get in touch
            </span>
          </div>
          <h2
            data-split
            className="max-w-xl font-sans text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl"
          >
            Let&apos;s build something{" "}
            <span className="text-primary">worth talking about.</span>
          </h2>
          <p
            data-reveal
            className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            Tell me a little about your project and I&apos;ll get back to you
            with the best way to move forward.
          </p>
          <div
            data-reveal
            className="mt-10 space-y-5 border-t border-border pt-7"
          >
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.12em] text-muted-foreground uppercase">
                Contact details
              </p>
              <p className="mt-2 text-lg font-semibold">
                {PersonalDetails.Name}
              </p>
            </div>
            <a
              href={"tel:+" + PersonalDetails.whatsappNumber}
              className="group flex w-fit items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="size-4 text-primary" />
              <span>{PersonalDetails.phone}</span>
              <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
            <a
              href={"mailto:" + PersonalDetails.email}
              className="group flex w-fit items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4 text-primary" />
              <span>{PersonalDetails.email}</span>
              <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          </div>
          <div data-reveal className="mt-8 flex items-center gap-3">
            <a
              href={
                "https://www.linkedin.com/in/" +
                PersonalDetails.linkedinUsername +
                "/"
              }
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Linkedin className="size-4" />
            </a>
            <a
              href={"https://ig.me/m/" + PersonalDetails.instagramUsername}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Instagram className="size-4" />
            </a>
          </div>
        </div>

        <div
          data-reveal
          className="w-full rounded-2xl border border-border bg-background p-6 text-foreground shadow-sm sm:p-8"
        >
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
