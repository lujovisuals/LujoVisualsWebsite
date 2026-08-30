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

function Home({ onOpenContact }) {
  // Borrow four project thumbnails for the hero collage stack.
  const [collageA, collageB, collageC, collageD] = PROJECTS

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

        {/* Right column: image collage */}
        <div className="relative mx-auto hidden h-[440px] w-full max-w-md lg:block">
          {collageD && (
            <motion.img
              {...springPopIn(0.5)}
              src={collageD.thumbnail}
              alt={collageD.name}
              className="absolute left-4 top-0 h-56 w-44 -rotate-6 rounded-2xl border border-neutral-200 object-cover shadow-lg"
            />
          )}
          {collageC && (
            <motion.img
              {...springPopIn(0.65)}
              src={collageC.thumbnail}
              alt={collageC.name}
              className="absolute right-0 top-6 h-60 w-48 rotate-6 rounded-2xl border border-neutral-200 object-cover shadow-lg"
            />
          )}
          {collageB && (
            <motion.img
              {...springPopIn(0.8)}
              src={collageB.thumbnail}
              alt={collageB.name}
              className="absolute bottom-8 left-0 h-64 w-52 -rotate-3 rounded-2xl border border-neutral-200 object-cover shadow-xl transition-transform duration-300 hover:scale-105"
            />
          )}
          {collageA && (
            <motion.img
              {...springPopIn(0.95)}
              src={collageA.thumbnail}
              alt={collageA.name}
              className="absolute bottom-0 right-6 h-72 w-56 rotate-2 rounded-2xl border border-neutral-200 object-cover shadow-2xl transition-transform duration-300 hover:scale-105"
            />
          )}
        </div>
      </div>
    </section>
  )
}

export default Home
