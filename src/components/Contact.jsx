import headshotUrl from '../Assets/Media (for website)/Headshot.JPG'
import { GridLines, Glow } from './Decor'

function Contact({ onOpenContact }) {
  return (
    <section
      id="contact"
      className="relative isolate flex min-h-screen scroll-mt-16 flex-col items-center justify-center overflow-hidden bg-white px-6 text-center"
    >
      <GridLines fade="ellipse 55% 50% at 50% 55%" />
      <Glow className="left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2" />
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
        Get In Touch
      </p>
      <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Let's create something together
      </h2>

      <div className="mt-10 w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-6 text-left shadow-sm sm:p-8">
        <img
          src={headshotUrl}
          alt="Peter Nguyen"
          className="h-12 w-12 rounded-full object-cover"
        />
        <p className="mt-5 text-2xl font-semibold leading-snug">
          <span className="block text-neutral-400">Have a project in mind?</span>
          <span className="block text-neutral-900">Tell me about it.</span>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-500">
          Send me your date, location and what you need, and I'll reply with a quote, usually the same day.
        </p>
        <button
          type="button"
          onClick={onOpenContact}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 hover:bg-neutral-800"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
            <path d="m3 6.5 9 6.5 9-6.5" />
          </svg>
          Start a Project
        </button>
      </div>
    </section>
  )
}

export default Contact
