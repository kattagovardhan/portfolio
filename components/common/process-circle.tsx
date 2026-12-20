import ScrollWordReveal from "./scroll-word-reveal"

// The circle fades in once via the page-level `data-reveal`; the heading's
// scrubbed word reveal lives in the ScrollWordReveal client shell.
export default function ProcessCircle() {
  return (
    <ScrollWordReveal
      data-reveal
      className="relative mx-auto aspect-square w-[min(78vw,31rem)] max-w-full"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-primary/15 bg-background"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full border border-primary/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[19%] rounded-full border border-primary/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[-4%] transform-[rotate(-24deg)_scaleY(.62)] rounded-full border border-dashed border-primary/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[-4%] transform-[rotate(28deg)_scaleY(.38)] rounded-full border border-primary/10"
      />
      <span
        aria-hidden="true"
        className="absolute top-[12%] left-[20%] size-2 rounded-full bg-primary"
      />
      <span
        aria-hidden="true"
        className="absolute top-[27%] right-[7%] size-1.5 rounded-full bg-primary/70"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-[16%] left-[12%] size-1.5 rounded-full border border-primary bg-background"
      />
      <span
        aria-hidden="true"
        className="absolute right-[22%] bottom-[7%] size-2 rounded-full bg-primary/50"
      />
      <span
        aria-hidden="true"
        className="absolute top-1/2 -left-2 size-1.5 -translate-y-1/2 rounded-full bg-primary/60"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[17%] text-center">
        <p
          data-eyebrow
          className="mb-5 font-mono text-[0.65rem] font-semibold tracking-[0.28em] text-primary uppercase sm:text-xs"
        >
          How I Work
        </p>
        <h2 className="font-sans text-3xl leading-[1.12] font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
          A simple process to turn your idea into{" "}
          <span className="text-primary">reality.</span>
        </h2>
      </div>
    </ScrollWordReveal>
  )
}
