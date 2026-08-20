import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'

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
  // Borrow two project thumbnails for the hero collage.
  const [collageA, collageB] = PROJECTS

  return (
    <section
      id="home"
      className="flex min-h-screen scroll-mt-16 items-center bg-white px-6 py-32"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* Left column: text & button */}
        <div className="text-center lg:text-left">
          <motion.div {...fadeSlideIn(0.1)}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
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
              LujoVisuals is a media company crafting premium photo and film
              work for brands that care about the details.
            </p>
          </motion.div>

          <motion.div {...fadeSlideIn(0.7)}>
            <button
              type="button"
              id="hero-contact-cta"
              onClick={onOpenContact}
              className="mt-10 inline-block rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105 hover:bg-neutral-800"
            >
              Send Me A Message
            </button>
          </motion.div>
        </div>

        {/* Right column: image collage */}
        <div className="relative mx-auto hidden h-[440px] w-full max-w-md lg:block">
          {collageA && (
            <motion.img
              {...springPopIn(0.6)}
              src={collageA.thumbnail}
              alt={collageA.name}
              className="absolute left-0 top-0 h-72 w-56 rounded-2xl border border-neutral-200 object-cover shadow-xl transition-transform duration-300 hover:scale-105"
            />
          )}
          {collageB && (
            <motion.img
              {...springPopIn(0.8)}
              src={collageB.thumbnail}
              alt={collageB.name}
              className="absolute bottom-0 right-0 h-64 w-52 rounded-2xl border border-neutral-200 object-cover shadow-xl transition-transform duration-300 hover:scale-105"
            />
          )}
        </div>
      </div>
    </section>
  )
}

export default Home
