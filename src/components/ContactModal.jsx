import { useEffect, useState } from 'react'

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
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <span className="text-lg font-medium tracking-tight text-neutral-900">
            LUJO<span className="font-light text-neutral-400">VISUALS</span>
          </span>
        </div>

        {status === 'success' ? (
          <div className="mt-6 text-center">
            <h3 className="text-xl font-bold text-neutral-900">
              Message sent
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Thanks for reaching out — we'll get back to you shortly.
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
            <h3 className="mt-6 text-center text-xl font-bold text-neutral-900">
              Let's talk
            </h3>
            <p className="mt-2 text-center text-sm leading-relaxed text-neutral-500">
              Fill out the form below and we'll get back to you shortly.
            </p>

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

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1 block text-xs font-medium text-neutral-600"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Let's work together"
                  className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-xs font-medium text-neutral-600"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us a bit about your project..."
                  className="w-full resize-none rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              {status === 'error' && (
                <p className="text-xs font-medium text-red-500">
                  Something went wrong sending your message. Please try again,
                  or email us directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-2 w-full rounded-full bg-neutral-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? 'Sending…' : 'Send Message'}
              </button>
            </form>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full text-center text-xs font-medium text-neutral-400 transition-colors hover:text-neutral-600"
            >
              Close
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default ContactModal
