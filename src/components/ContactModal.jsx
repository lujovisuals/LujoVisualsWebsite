import { useEffect, useState } from 'react'
import headshotUrl from '../Assets/Media (for website)/Headshot.JPG'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzdjnvnn'

function ContactModal({ open, onClose }) {
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  // Reset to a clean form every time the popup is reopened.
  useEffect(() => {
    if (open) {
      setStatus('idle')
    }
  }, [open])

  if (!open) return null

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.target
    setStatus('submitting')

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })

      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/40 px-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-8 text-left shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-6 top-6 text-neutral-400 transition-colors hover:text-neutral-900"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-5 w-5"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="pr-6">
            <h3 className="text-2xl font-bold text-neutral-900">
              Message sent
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Thanks for reaching out. I'll get back to you shortly, usually the same day.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-full bg-neutral-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h3 className="pr-6 text-3xl font-bold tracking-tight text-neutral-900">
              Contact
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Tell me what you're planning and I'll reply with a quote, usually the same day.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <img
                src={headshotUrl}
                alt="Peter Nguyen"
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-neutral-900">
                  Peter Nguyen
                </p>
                <a
                  href="mailto:petervngu@gmail.com"
                  className="text-xs text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  petervngu@gmail.com
                </a>
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1 block text-xs font-medium text-neutral-600"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1 block text-xs font-medium text-neutral-600"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="jane@example.com"
                  className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-type"
                    className="mb-1 block text-xs font-medium text-neutral-600"
                  >
                    Type of shoot
                  </label>
                  <select
                    id="contact-type"
                    name="shoot_type"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 bg-white"
                  >
                    <option value="" disabled>
                      Choose one
                    </option>
                    <option>Event or conference</option>
                    <option>Real estate</option>
                    <option>Testimonial or brand video</option>
                    <option>Restaurant or small business</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-when"
                    className="mb-1 block text-xs font-medium text-neutral-600"
                  >
                    Date and location
                  </label>
                  <input
                    id="contact-when"
                    name="date_and_location"
                    type="text"
                    placeholder="e.g. Mar 3, Brickell"
                    className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-xs font-medium text-neutral-600"
                >
                  About your project
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="What do you need? e.g. a 90-second recap and photos of a one-day conference"
                  className="w-full resize-none rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              {status === 'error' && (
                <p className="text-xs font-medium text-red-500">
                  Something went wrong sending your message. Please try again,
                  or email me directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  'Sending…'
                ) : (
                  <>
                    Send Message
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default ContactModal
