import headshotUrl from '../Assets/Media (for website)/Headshot.JPG'

function Contact({ onOpenContact }) {
  return (
    <section
      id="contact"
      className="flex min-h-screen scroll-mt-16 flex-col items-center justify-center bg-white px-6 text-center"
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
        Get In Touch
      </p>
      <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Let's create something together
      </h2>
<<<<<<< Updated upstream

      <div className="mt-10 w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-6 text-left shadow-sm sm:p-8">
        <img
          src={headshotUrl}
          alt="Peter Nguyen"
          className="h-12 w-12 rounded-full object-cover"
        />
        <p className="mt-5 text-2xl font-semibold leading-snug">
          <span className="text-neutral-400">Have a follow-up question? </span>
          <span className="text-neutral-900">Send me an email!</span>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-500">
          Learn more about how I work and how I can help you and your
          business bring a creative idea to life.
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
          Email Me
        </button>
=======
      <p className="mt-6 max-w-xl text-base text-neutral-500">
        Send me your date and what you need, and I'll reply with a package
        and price the same day. Use the contact button at the bottom of the
        screen, or reach out directly.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 text-sm font-medium text-neutral-700 sm:flex-row sm:gap-8">
        <a href="mailto:petervngu@gmail.com" className="transition-colors hover:text-neutral-400">
          petervngu@gmail.com
        </a>
        <a href="https://www.instagram.com/creatorpeterfilms/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-neutral-400">
          Instagram
        </a>
        <a href="https://www.youtube.com/@creator-peter" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-neutral-400">
          YouTube
        </a>
>>>>>>> Stashed changes
      </div>
    </section>
  )
}

export default Contact
