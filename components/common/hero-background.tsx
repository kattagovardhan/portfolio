import Image from "next/image"

// Server-rendered; no JavaScript of its own.
// - settle layer: eases from a slight zoom to rest on first paint (CSS
//   `intro-settle` in globals.css), so the LCP-sized image is never hidden.
// - drift layer: sinks a little while the hero scrolls away (scrubbed by
//   `data-drift` in hooks/use-page-motion.ts), on decoration only.
export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div data-drift="12" className="absolute inset-0">
        <div data-hero-settle className="absolute inset-0">
          <Image
            src="/hero_background.webp"
            alt=""
            fill
            priority
            quality={75}
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
        </div>
      </div>
    </div>
  )
}
