import Image from "next/image"

// Server-rendered; no JavaScript of its own.
// - settle layer: eases from a slight zoom to rest on first paint (CSS
//   `intro-settle` in globals.css), so the LCP-sized image is never hidden.
// - drift layer: sinks a little while the hero scrolls away (scrubbed by
//   `data-drift` in hooks/use-page-motion.ts), on decoration only.
// - scrim: below `lg` the photo is a band above the copy and fades out at its
//   bottom edge; from `lg` up it fills the hero and fades behind the copy.
export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46svh] overflow-hidden lg:h-full">
      <div data-drift="12" className="absolute inset-0">
        <div data-hero-settle className="absolute inset-0">
          <Image
            src="/hero_background.webp"
            alt="Govardhan Katta sitting at a desk and working on a laptop"
            fill
            priority
            quality={75}
            sizes="(max-width: 1023px) 170vw, 100vw"
            className="object-cover object-[64%_20%] opacity-85 lg:object-center"
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-background to-transparent to-35% lg:bg-linear-to-r lg:from-background/85 lg:via-background/60 lg:via-30% lg:to-60%" />
    </div>
  )
}
