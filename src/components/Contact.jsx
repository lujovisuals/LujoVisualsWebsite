function Contact() {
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
      </div>
    </section>
  )
}

export default Contact
