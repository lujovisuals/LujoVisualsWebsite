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
      <p className="mt-6 max-w-xl text-base text-neutral-500">
        Use the floating contact button at the bottom of the screen, or reach
        out directly.
      </p>
      <button
        type="button"
        onClick={onOpenContact}
        className="mt-10 inline-block rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105 hover:bg-neutral-800"
      >
        Start a Conversation
      </button>
    </section>
  )
}

export default Contact
