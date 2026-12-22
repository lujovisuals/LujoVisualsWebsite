import { useState } from 'react'

const FAQS = [
  {
    q: 'What kinds of projects do you take on?',
    a: 'Events and conferences, real estate listings, customer testimonials and brand stories, and social content for restaurants and small businesses. If it needs photo or video, ask me.',
  },
  {
    q: 'How does pricing work?',
    a: "Every project is quoted on time on site, what you need delivered, and how fast you need it. Send me your date and the details, and I'll reply with a clear quote, usually the same day. A 50% deposit books your date, and the balance is due on delivery.",
  },
  {
    q: 'How fast will I get my photos and videos?',
    a: 'Edited photos usually within 24–48 hours, and finished videos within 5–7 days. Rush delivery and same-day reels for events are available when booked ahead.',
  },
  {
    q: 'How many revisions are included?',
    a: 'Two rounds of revisions are included on every video. Extra rounds can be added if you need them.',
  },
  {
    q: 'What will I receive?',
    a: 'Edited photos and finished videos, exported for wherever you\'re posting them: widescreen for your website and YouTube, vertical for Reels and TikTok. Everything arrives in one organized download folder. Raw footage is available as an add-on.',
  },
  {
    q: 'Do you shoot both photo and video?',
    a: 'Yes. One booking covers both, so you get photos and video from the same day without coordinating two people.',
  },
  {
    q: 'Do you travel?',
    a: "I'm based in Miami and shoot across South Florida. I'm also available for shoots out of state and abroad, with travel costs included in your quote.",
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
