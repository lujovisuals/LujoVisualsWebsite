import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import headshotUrl from '../Assets/Media (for website)/Headshot.JPG'

// Smooth ease-out curve shared by the left-column entrance animations.
const EASE = [0.22, 1, 0.36, 1]

const fadeSlideIn = (delay) => ({
  initial: { x: -50, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.7, delay, ease: EASE },
})

const springPopIn = (delay) => ({
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { type: 'spring', stiffness: 100, damping: 15, delay },
})

// One photo from each of the first four projects.
const SLIDES = PROJECTS.slice(0, 4).map((project) => ({
  id: project.id,
  name: project.name,
  src: project.images[0],
}))

const AUTO_ADVANCE_MS = 4500

// Fixed fan-stack "slots", back to front -- the last slot is always the
// active/front card. Advancing the carousel shuffles which photo sits in
// which slot rather than swapping a single image, so the stacked-photo
// look stays intact while it cycles.
const SLOTS = [
  { pos: 'left-4 top-0 h-56 w-44', rotate: -6, z: 10, shadow: 'shadow-lg', dim: 'opacity-70' },
  { pos: 'right-0 top-6 h-60 w-48', rotate: 6, z: 20, shadow: 'shadow-lg', dim: 'opacity-80' },
  { pos: 'bottom-8 left-0 h-64 w-52', rotate: -3, z: 30, shadow: 'shadow-xl', dim: 'opacity-90' },
  { pos: 'bottom-0 right-6 h-72 w-56', rotate: 2, z: 40, shadow: 'shadow-2xl', dim: 'opacity-100' },
]

const STACK_SPRING = { type: 'spring', stiffness: 260, damping: 28 }

function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = SLIDES.length

  useEffect(() => {
    if (paused || total <= 1) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % total)
    }, AUTO_ADVANCE_MS)
    return () => clearInterval(timer)
  }, [paused, total])

  if (total === 0) return null

  const goTo = (next) => setIndex((next + total) % total)

  return (
    <motion.div
      {...springPopIn(0.6)}
      className="mx-auto hidden flex-col items-center lg:flex"
    >
      <div
        className="relative h-[420px] w-full max-w-md"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {SLIDES.map((slide, i) => {
          // How many steps behind the front card this photo currently is.
          const distance = (i - index + total) % total
          const slot = SLOTS[total - 1 - distance]
          const isFront = distance === 0

          return (
            <motion.div
              key={slide.id}
              layout
              animate={{ rotate: slot.rotate }}
              transition={STACK_SPRING}
              className={`absolute ${slot.pos} ${slot.dim} transition-opacity duration-500`}
              style={{ zIndex: slot.z }}
            >
              <img
                src={slide.src}
                alt={slide.name}
                className={`h-full w-full rounded-2xl border border-neutral-200 object-cover ${slot.shadow}`}
              />
              {isFront && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-black/70 via-black/10 to-transparent p-4">
                  <span className="text-sm font-semibold text-white">
                    {slide.name}
                  </span>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Previous photo"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-sm transition-colors hover:bg-neutral-100"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div className="flex gap-1.5">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${slide.name}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-5 bg-neutral-900' : 'w-1.5 bg-neutral-300 hover:bg-neutral-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Next photo"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-sm transition-colors hover:bg-neutral-100"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </motion.div>
  )
}

function Home({ onOpenContact }) {

  return (
    <section
      id="home"
      className="flex min-h-screen scroll-mt-16 items-center bg-white px-6 py-32"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* Left column: text & button */}
        <div className="text-center lg:text-left">
          <motion.div {...fadeSlideIn(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-semibold text-neutral-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Available for Inquiries
            </span>
          </motion.div>

          <motion.div {...fadeSlideIn(0.1)}>
<<<<<<< Updated upstream
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Film &amp; Photography Studio
=======
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Miami Photo &amp; Video
>>>>>>> Stashed changes
            </p>
          </motion.div>

          <motion.div {...fadeSlideIn(0.3)}>
            <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight text-neutral-900 sm:text-6xl md:text-7xl">
              Photo and video that gets you booked, seen and sold.
            </h1>
          </motion.div>

          <motion.div {...fadeSlideIn(0.5)}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-500 lg:mx-0">
<<<<<<< Updated upstream
              hello, I&apos;m <span className="font-semibold text-neutral-900">Peter</span> - a mixed-media specialist based out of <span className="font-semibold text-neutral-900">Miami, Florida</span>.
            </p>
            <p className="mx-auto mt-2 max-w-xl text-lg text-neutral-500 lg:mx-0">
              I execute photo and video.
=======
              Events, real estate and brand stories across South Florida, with
              fast delivery and same-day reels so you can post while it still
              matters.
>>>>>>> Stashed changes
            </p>
          </motion.div>

          <motion.div
            {...fadeSlideIn(0.7)}
            className="mt-10 flex justify-center lg:justify-start"
          >
            <button
              type="button"
              id="hero-contact-cta"
              onClick={onOpenContact}
              className="inline-flex items-center gap-3 rounded-full bg-neutral-900 py-2 pl-2 pr-6 text-sm font-semibold text-white transition-transform hover:scale-105 hover:bg-neutral-800"
            >
              <img
                src={headshotUrl}
                alt="Peter, founder of LujoVisuals"
                className="h-9 w-9 rounded-full border-2 border-white object-cover"
              />
              Send Me A Message
            </button>
            <a
              href="#services"
              className="mt-4 ml-0 inline-block rounded-full border border-neutral-300 px-8 py-3.5 text-sm font-semibold text-neutral-900 transition-transform hover:scale-105 hover:border-neutral-900 sm:ml-3"
            >
              See Services
            </a>
          </motion.div>
        </div>

        {/* Right column: photo carousel */}
        <HeroCarousel />
      </div>
    </section>
  )
}

export default Home
