import { useState } from 'react'

const FAQS = [
  {
    q: 'What types of projects do you take on?',
    a: 'Commercial cutdowns, brand docs, social-first reels, and event/session coverage. I work directly with brands, agencies, and creators who need pacing that matches platform algorithms.',
  },
  {
    q: 'How does pricing work?',
    a: "Every shoot is scoped to your timeline, deliverables, and distribution needs. I'll send a transparent breakdown after our initial call so there are no surprises. Typically, payments are structured as a 50% deposit, with the balance due upon final delivery.",
  },
  {
    q: "What's your typical turnaround time?",
    a: 'Rough cuts in 1–2 business days. Final delivery (color grade, sound mix, platform formatting) in 3–5 days depending on scope and revision rounds.',
  },
  {
    q: 'How many revisions are included?',
    a: 'Two structured revision rounds are included in every edit. Additional rounds or format variations can be added at a flat rate.',
  },
  {
    q: 'What deliverables will I receive?',
    a: 'Platform-optimized exports (MP4/MOV), project files on request, and a delivery folder with labeled assets.',
  },
  {
    q: 'Do you shoot locally or travel?',
    a: 'Both. Based in Miami, FL. I cover travel within South Florida at standard rates. International & out-of-state shoots are scoped separately.',
  },
  {
    q: 'Do you shoot outside your home region?',
    a: "Yes. I'm available for location work and travel. Expenses are handled either at client cost or built into a higher day rate depending on distance and scope.",
  },
]

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-neutral-200 py-6">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-6 text-left"
      >
        <span className="text-base font-semibold text-neutral-900 sm:text-lg">
          {item.q}
        </span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 transition-transform duration-300 ${
            isOpen ? 'rotate-45' : ''
          }`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl text-sm leading-relaxed text-neutral-500 sm:text-base">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  )
}

function Faq() {
  const [openItems, setOpenItems] = useState(() => new Set())

  const toggle = (index) => {
    setOpenItems((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <section
      id="faq"
      className="scroll-mt-16 bg-neutral-50 px-6 py-24"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400 lg:text-left">
          FAQ
        </p>
        <h2 className="text-center text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl lg:text-left">
          Questions &amp; answers
        </h2>

        <div className="mt-12">
          {FAQS.map((item, index) => (
            <FaqItem
              key={item.q}
              item={item}
              isOpen={openItems.has(index)}
              onToggle={() => toggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
