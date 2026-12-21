import type { Metadata } from "next"
import { PersonalDetails } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What information Govardhan Katta's website handles, who receives it when you get in touch, how long messages are kept and how to have yours deleted.",
  alternates: { canonical: "/privacy-policy" },
}

// Keep this in step with what the site really does. Review it whenever a form
// backend, cookies, analytics or another third-party service is added.
const sections = [
  {
    title: "Project enquiries",
    body: [
      "The contact form builds a message in your browser from the answers you choose. This website doesn't save those answers or send them anywhere by itself.",
      "Your message only reaches me if you send it by WhatsApp, email, LinkedIn or Instagram. That service then handles it under its own privacy policy.",
    ],
  },
  {
    title: "What I receive and why",
    body: [
      "When you contact me, I receive what you write plus the details that come with it, such as your name, phone number, email address or profile. I use this to reply, prepare a quote and carry out any work we agree on.",
      "I don't sell your information or add you to a marketing list.",
    ],
  },
  {
    title: "Visitor statistics",
    body: [
      "I use Vercel Web Analytics to see which pages are visited, which sites visitors come from, and general details such as country, browser and device type. It doesn't use cookies, and I can't identify you from it.",
      "The hosting provider may also keep short-term technical logs, including IP addresses, to run and protect the website.",
    ],
  },
  {
    title: "Cookies",
    body: ["This website doesn't set advertising or tracking cookies."],
  },
  {
    title: "How long I keep messages",
    body: [
      "I keep enquiries and project messages for as long as I need them to discuss or support your project, or to meet legal and accounting duties. You can ask me to delete them sooner.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask what information I hold about you, or ask me to correct or delete it. I may need to keep some records if the law requires it.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "If the way this website handles information changes, I'll update this page and the date at the top.",
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 pt-36 pb-24 sm:pt-44 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated <time dateTime="2026-12-21">21 December 2026</time>
        </p>
        <p className="mt-8 text-lg leading-relaxed text-foreground/80">
          This website is run by {PersonalDetails.Name}. This page explains what
          information it handles and what happens when you contact me.
        </p>

        {sections.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="text-xl font-bold tracking-tight">
              {section.title}
            </h2>
            {section.body.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-3 text-base leading-relaxed text-foreground/75"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-12">
          <h2 className="text-xl font-bold tracking-tight">Contact</h2>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            For any privacy question or request, email{" "}
            <a
              href={`mailto:${PersonalDetails.email}`}
              className="font-medium wrap-anywhere text-primary underline underline-offset-4"
            >
              {PersonalDetails.email}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  )
}
