import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import headshotUrl from '../Assets/Media (for website)/Headshot.JPG'
import { GridLines, Glow } from './Decor'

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

// One photo from each of the first seven projects.
const SLIDES = PROJECTS.slice(0, 7).map((project) => ({
  id: project.id,
  name: project.name,
  src: project.images[0] || project.thumbnail,
}))

const AUTO_ADVANCE_MS = 4500

// Fixed fan-stack "slots", back to front -- the last slot is always the
// active/front card. Advancing the carousel shuffles which photo sits in
// which slot rather than swapping a single image, so the stacked-photo
// look stays intact while it cycles.
const SLOTS = [
  { pos: 'left-0 top-12 h-48 w-36', rotate: -12, z: 10, shadow: 'shadow-md', dim: 'opacity-60' },
  { pos: 'right-0 top-2 h-52 w-40', rotate: 11, z: 11, shadow: 'shadow-md', dim: 'opacity-60' },
  { pos: 'left-[24%] top-0 h-52 w-40', rotate: -3, z: 12, shadow: 'shadow-lg', dim: 'opacity-70' },
  { pos: 'right-2 bottom-14 h-56 w-44', rotate: 7, z: 20, shadow: 'shadow-lg', dim: 'opacity-80' },
  { pos: 'left-2 bottom-4 h-60 w-44', rotate: -7, z: 30, shadow: 'shadow-xl', dim: 'opacity-85' },
  { pos: 'right-[16%] top-14 h-60 w-48', rotate: 4, z: 35, shadow: 'shadow-xl', dim: 'opacity-90' },
  { pos: 'bottom-0 left-[33%] h-80 w-60', rotate: 1, z: 40, shadow: 'shadow-2xl', dim: 'opacity-100' },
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
        className="relative h-[500px] w-[34rem] max-w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {SLIDES.map((slide, i) => {
          // How many steps behind the front card this photo currently is.
          const distance = (i - index + total) % total
          // The front photo always takes the last slot; with fewer photos
          // than slots, the backmost slots are simply left empty.
          const slot = SLOTS[SLOTS.length - 1 - distance]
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

// Small-screen version of the photo stack (phones and narrow windows,
// where the big carousel is hidden): a fan of three photos that slowly
// rotates through the same projects.
const FAN = [
  { pos: 'left-0 top-6 h-48 w-36', rotate: -9, z: 10 },
  { pos: 'right-0 top-6 h-48 w-36', rotate: 9, z: 20 },
  { pos: 'left-1/2 top-0 h-56 w-44 -ml-22', rotate: 0, z: 30 },
]

function MobileFan() {
  const [start, setStart] = useState(0)
  const total = SLIDES.length

  useEffect(() => {
    if (total <= 3) return
    const timer = setInterval(() => setStart((i) => (i + 1) % total), AUTO_ADVANCE_MS)
    return () => clearInterval(timer)
  }, [total])

  if (total === 0) return null
  const shown = FAN.map((_, i) => SLIDES[(start + i) % total])

  return (
    <motion.div
      {...springPopIn(0.8)}
      className="relative mx-auto mt-12 h-60 w-full max-w-xs lg:hidden"
      aria-hidden="true"
    >
      {FAN.map((spot, i) => {
        const slide = shown[i]
        return (
          <div
            key={spot.pos}
            className={`absolute ${spot.pos} overflow-hidden rounded-2xl border-2 border-white bg-neutral-200 shadow-xl`}
            style={{ transform: `rotate(${spot.rotate}deg)`, zIndex: spot.z }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={slide.id}
                src={slide.src}
                alt=""
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        )
      })}
    </motion.div>
  )
}

// Bouncing arrow at the bottom of the hero that hints there's more below.
function ScrollCue() {
  return (
    <motion.button
      type="button"
      aria-label="Scroll to see my work"
      onClick={() =>
        document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 8, 0] }}
      transition={{
        opacity: { delay: 1.4, duration: 0.6 },
        y: { delay: 1.4, duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="absolute bottom-6 left-1/2 -ml-6 flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-white/80 text-neutral-700 shadow-md backdrop-blur-sm transition-colors hover:bg-neutral-900 hover:text-white"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
    </motion.button>
  )
}

function Home({ onOpenContact }) {

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen scroll-mt-16 items-center overflow-hidden bg-white px-6 py-32"
    >
      <GridLines fade="ellipse 75% 65% at 50% 45%" />
      <Glow className="right-[8%] top-1/4 h-96 w-96" />
      <Glow className="left-[5%] bottom-[10%] h-72 w-72" color="rgba(214,170,120,0.14)" />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* Left column: text & button */}
        <div className="text-center lg:text-left">
          <motion.div {...fadeSlideIn(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-semibold text-neutral-700 shadow-sm">
              <span className="status-dot relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="status-dot-ring absolute inset-0 rounded-full bg-green-400" />
                <span className="status-dot-core relative h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              Available for Inquiries
            </span>
          </motion.div>

          <motion.div {...fadeSlideIn(0.2)}>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold tracking-tight text-neutral-900 sm:text-6xl">
              Hi, I&apos;m Peter
            </h1>
          </motion.div>

          <motion.div {...fadeSlideIn(0.4)}>
            <p className="mx-auto mt-5 max-w-xl text-xl font-medium text-neutral-700 lg:mx-0">
              A mixed-media specialist executing photo and video for events,
              real estate and brands.
            </p>
            <p className="mx-auto mt-2 max-w-xl text-lg text-neutral-500 lg:mx-0">
              Based in <span className="font-semibold text-neutral-900">Miami</span>.
              Available <span className="font-semibold text-neutral-900">wherever</span>{' '}
              the shoot is.
            </p>
          </motion.div>

          <motion.div
            {...fadeSlideIn(0.7)}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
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
                className="h-9 w-9 rounded-full border-2 border-black object-cover"
              />
              Send Me A Message
            </button>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('services')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="inline-block rounded-full border border-neutral-300 px-6 py-3.5 text-sm font-semibold text-neutral-900 transition-transform hover:scale-105 hover:border-neutral-900"
            >
              See Services
            </button>
          </motion.div>

          <MobileFan />
        </div>

        {/* Right column: photo carousel */}
        <HeroCarousel />
      </div>

      <ScrollCue />
    </section>
  )
}

export default Home
