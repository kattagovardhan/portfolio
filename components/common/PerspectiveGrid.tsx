import React from 'react'

export default function PerspectiveGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-85 overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 85%, transparent) 0%, color-mix(in oklch, var(--foreground) 30%, transparent) 55%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 85%, transparent) 0%, color-mix(in oklch, var(--foreground) 30%, transparent) 55%, transparent 100%)",
      }}
    >
      <div
        className="mx-auto h-150 w-[140%] translate-x-[-14%]"
        style={{
          transform: "perspective(550px) rotateX(62deg)",
          transformOrigin: "top center",
          backgroundImage: `
            linear-gradient(to right, color-mix(in oklch, var(--primary) 14%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in oklch, var(--primary) 14%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: "64px 48px",
        }}
      />
    </div>
  )
}
