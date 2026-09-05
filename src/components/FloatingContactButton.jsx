import { useEffect, useState } from 'react'

// `forceVisible` is true whenever the hero's "Send Me A Message" button
// isn't on the page to watch (e.g. while viewing a project detail page) —
// in that case the floating button should just always show.
function FloatingContactButton({ onOpenContact, forceVisible }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (forceVisible) {
      setVisible(true)
      return
    }

    const heroButton = document.getElementById('hero-contact-cta')
    if (!heroButton) {
      setVisible(true)
      return
    }

    setVisible(false)
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 },
    )
    observer.observe(heroButton)

    return () => observer.disconnect()
  }, [forceVisible])

  return (
    <button
      type="button"
      onClick={onOpenContact}
      className={`fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-neutral-900/20 transition-all duration-300 hover:scale-105 hover:bg-neutral-800 active:scale-95 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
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
      Contact
    </button>
  )
}

export default FloatingContactButton
