import { CubeVariant } from "@/lib/types"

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

export function IsometricIllustration({ variant }: { variant: CubeVariant }) {
  // Painter's algorithm: render back-to-front (lowest x+y first, lowest z first)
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
    // 3x3x2 stacked block ("Technology that doesn't scale")
    for (let z = 0; z < 3; z++) {
      for (let x = 0; x < 3; x++) {
        for (let y = 0; y < 3; y++) {
          cubes.push({ x, y, z })
        }
      }
    }
  }

  return (
    <svg
      viewBox="0 0 220 155"
      className="mx-auto mt-6 h-36 w-full max-w-55 overflow-visible mask-[linear-gradient(to_bottom,black_25%,transparent_80%)]"
      aria-hidden="true"
    >
      {cubes.map((c, idx) => (
        <IsoCube key={idx} {...c} />
      ))}
    </svg>
  )
}
