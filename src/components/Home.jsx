import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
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

function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || SLIDES.length <= 1) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length)
    }, AUTO_ADVANCE_MS)
    return () => clearInterval(timer)
  }, [paused])

  if (SLIDES.length === 0) return null

  const goTo = (next) => setIndex((next + SLIDES.length) % SLIDES.length)
  const current = SLIDES[index]

  return (
    <motion.div
      {...springPopIn(0.6)}
      className="relative mx-auto hidden h-[440px] w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 shadow-2xl lg:block"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={current.id}
          src={current.src}
          alt={current.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent p-5">
        <span className="text-sm font-semibold text-white">
          {current.name}
        </span>
      </div>

      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="Previous photo"
        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-neutral-900 shadow-md backdrop-blur-sm transition-colors hover:bg-white"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        aria-label="Next photo"
        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-neutral-900 shadow-md backdrop-blur-sm transition-colors hover:bg-white"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <div className="absolute bottom-4 right-5 flex gap-1.5">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to ${slide.name}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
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
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Film &amp; Photography Studio
            </p>
          </motion.div>

          <motion.div {...fadeSlideIn(0.3)}>
            <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight text-neutral-900 sm:text-6xl md:text-7xl">
              Visual stories, told with intention.
            </h1>
          </motion.div>

          <motion.div {...fadeSlideIn(0.5)}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-500 lg:mx-0">
              hello, I&apos;m <span className="font-semibold text-neutral-900">Peter</span> - a mixed-media specialist based out of <span className="font-semibold text-neutral-900">Miami, Florida</span>.
            </p>
            <p className="mx-auto mt-2 max-w-xl text-lg text-neutral-500 lg:mx-0">
              I execute photo and video.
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
          </motion.div>
        </div>

        {/* Right column: photo carousel */}
        <HeroCarousel />
      </div>
    </section>
  )
}

export default Home
