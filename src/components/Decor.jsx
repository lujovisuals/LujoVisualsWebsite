// Decorative background geometry. Purely visual: each piece sits behind
// a section's content (the section needs `relative isolate`) and ignores
// clicks. Colors come from the Lujo navy (#182532) at very low opacity,
// so it adds texture without competing with the photos.

const NAVY = '24,37,50'

// Thin square grid that fades out toward the edges.
export function GridLines({ size = 56, opacity = 0.06, fade = 'ellipse 70% 60% at 50% 40%' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        backgroundImage: `linear-gradient(rgba(${NAVY},${opacity}) 1px, transparent 1px), linear-gradient(90deg, rgba(${NAVY},${opacity}) 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
        maskImage: `radial-gradient(${fade}, black 30%, transparent 75%)`,
        WebkitMaskImage: `radial-gradient(${fade}, black 30%, transparent 75%)`,
      }}
    />
  )
}

// Dot grid, also faded at the edges.
export function DotGrid({ size = 22, opacity = 0.14, fade = 'ellipse 80% 70% at 50% 50%' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        backgroundImage: `radial-gradient(rgba(${NAVY},${opacity}) 1.2px, transparent 1.2px)`,
        backgroundSize: `${size}px ${size}px`,
        maskImage: `radial-gradient(${fade}, black 35%, transparent 80%)`,
        WebkitMaskImage: `radial-gradient(${fade}, black 35%, transparent 80%)`,
      }}
    />
  )
}

// Soft blurred color glow. `className` positions and sizes it.
export function Glow({ className = '', color = `rgba(${NAVY},0.10)` }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 rounded-full blur-3xl ${className}`}
      style={{ background: color }}
    />
  )
}

// Large thin concentric rings, like ripples.
export function Rings({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      fill="none"
      className={`pointer-events-none absolute -z-10 ${className}`}
    >
      {[60, 110, 160, 199].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} stroke={`rgba(${NAVY},0.08)`} strokeWidth="1" />
      ))}
    </svg>
  )
}

// Small "+" marks at the four corners of a framed area.
export function CornerMarks() {
  const mark = 'pointer-events-none absolute h-4 w-4 text-neutral-300'
  const plus = (
    <svg viewBox="0 0 16 16" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M8 0v16M0 8h16" />
    </svg>
  )
  return (
    <>
      <span aria-hidden="true" className={`${mark} -left-2 -top-2`}>{plus}</span>
      <span aria-hidden="true" className={`${mark} -right-2 -top-2`}>{plus}</span>
      <span aria-hidden="true" className={`${mark} -bottom-2 -left-2`}>{plus}</span>
      <span aria-hidden="true" className={`${mark} -bottom-2 -right-2`}>{plus}</span>
    </>
  )
}
