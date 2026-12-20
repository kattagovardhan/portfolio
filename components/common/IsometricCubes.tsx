"use client"

import { useRef } from "react"
import { CubeVariant } from "@/lib/types"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"

interface CubePos {
  x: number
  y: number
  z: number
  highlight?: boolean
}

function IsoCube({ x, y, z, highlight = false }: CubePos) {
  const dx = 24
  const dy = 12
  const dz = 24

  // Convert 3D grid coordinates (x, y, z) to 2D SVG screen coordinates
  const cx = 110 + (x - y) * dx
  const cy = 62 + (x + y) * dy - z * dz

  const topFace = `${cx},${cy - dy} ${cx + dx},${cy} ${cx},${cy + dy} ${cx - dx},${cy}`
  const leftFace = `${cx - dx},${cy} ${cx},${cy + dy} ${cx},${cy + dy + dz} ${cx - dx},${cy + dz}`
  const rightFace = `${cx},${cy + dy} ${cx + dx},${cy} ${cx + dx},${cy + dz} ${cx},${cy + dy + dz}`

  const strokeColor = highlight
    ? "var(--primary)"
    : "color-mix(in oklch, var(--primary) 65%, transparent)"
  const topFill = highlight
    ? "var(--primary-foreground)"
    : "color-mix(in oklch, var(--primary-foreground) 75%, var(--primary) 25%)"
  const sideFill = highlight
    ? "color-mix(in oklch, var(--primary-foreground) 85%, var(--primary) 15%)"
    : "var(--secondary)"

  return (
    <g stroke={strokeColor} strokeWidth="1.2" strokeLinejoin="round">
      <polygon points={leftFace} fill={sideFill} />
      <polygon points={rightFace} fill="var(--card)" />
      <polygon points={topFace} fill={topFill} />
    </g>
  )
}

type Column = { x: number; y: number; cubes: CubePos[] }

function buildCubes(variant: CubeVariant): CubePos[] {
  const cubes: CubePos[] = []

  if (variant === "flat") {
    for (let x = 0; x < 3; x++) {
      for (let y = 0; y < 3; y++) {
        cubes.push({ x, y, z: 0 })
        cubes.push({ x, y, z: 1 })
      }
    }
  } else if (variant === "elevated") {
    for (let x = 0; x < 3; x++) {
      for (let y = 0; y < 3; y++) {
        const isCenter = x === 1 && y === 1
        cubes.push({ x, y, z: 0 })
        cubes.push({ x, y, z: 1 })
        if (isCenter) {
          cubes.push({ x, y, z: 1.75, highlight: true })
        }
      }
    }
  } else {
    // 3x3x3 stacked block ("Technology that doesn't scale")
    for (let z = 0; z < 3; z++) {
      for (let x = 0; x < 3; x++) {
        for (let y = 0; y < 3; y++) {
          cubes.push({ x, y, z })
        }
      }
    }
  }

  return cubes
}

// Group cubes into vertical columns so a whole stack moves as one and cubes
// never pass through each other. Painter's algorithm: columns render back to
// front (x, then y), each column bottom to top.
function toColumns(cubes: CubePos[]): Column[] {
  const columns = new Map<string, Column>()
  for (const cube of cubes) {
    const key = `${cube.x},${cube.y}`
    const column = columns.get(key) ?? { x: cube.x, y: cube.y, cubes: [] }
    column.cubes.push(cube)
    columns.set(key, column)
  }
  return [...columns.values()]
    .sort((a, b) => a.x - b.x || a.y - b.y)
    .map((column) => ({
      ...column,
      cubes: column.cubes.sort((a, b) => a.z - b.z),
    }))
}

const LIFT = 7 // SVG units a column rises (dz = 24, so under a third of a cube)
const PERIOD = 1.6 // seconds for one rise or fall
const WAVE_STEP = 0.22 // delay per diagonal step from the back corner
const MAX_WAVE = 4 // x + y of the front corner (2, 2)

export function IsometricIllustration({ variant }: { variant: CubeVariant }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const columns = toColumns(buildCubes(variant))

  useGSAP(
    () => {
      const svg = svgRef.current
      if (!svg) return
      const mm = gsap.matchMedia()

      // Continuous by design. Reduced motion leaves the illustration static.
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ paused: true })

        // Columns bob in a diagonal wave, back corner (0,0) leading.
        gsap.utils
          .toArray<SVGGElement>("[data-column]", svg)
          .forEach((column) => {
            const wave = Number(column.dataset.wave)
            tl.fromTo(
              column,
              { y: 0 },
              {
                y: -LIFT,
                duration: PERIOD,
                ease: "sine.inOut",
                yoyo: true,
                repeat: -1,
              },
              wave * WAVE_STEP
            )
          })

        // The highlighted cube floats on its own slower rhythm above the stack.
        gsap.utils.toArray<SVGGElement>("[data-float]", svg).forEach((cube) => {
          tl.fromTo(
            cube,
            { y: 0 },
            {
              y: -LIFT * 1.3,
              duration: PERIOD * 1.35,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            },
            0
          )
        })

        // Skip past the last column's start offset so every column is already
        // mid-wave on the first frame instead of rising from flat.
        tl.time(MAX_WAVE * WAVE_STEP)

        // Only run while on screen: no CPU spent on off-screen loops.
        ScrollTrigger.create({
          trigger: svg,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
        })
      })

      return () => mm.revert()
    },
    { scope: svgRef }
  )

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 220 155"
      className="mx-auto mt-6 h-36 w-full max-w-55 overflow-visible mask-[linear-gradient(to_bottom,black_25%,transparent_80%)]"
      aria-hidden="true"
    >
      {columns.map(({ x, y, cubes }) => (
        <g key={`${x},${y}`} data-column data-wave={x + y}>
          {cubes.map((cube) =>
            cube.highlight ? (
              <g key={cube.z} data-float>
                <IsoCube {...cube} />
              </g>
            ) : (
              <IsoCube key={cube.z} {...cube} />
            )
          )}
        </g>
      ))}
    </svg>
  )
}
