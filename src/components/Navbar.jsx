const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#/portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
]

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function scrollToId(href) {
  const target = document.querySelector(href)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// `onNavigate` is provided when a non-scrolling view (like a project detail
// page) is currently showing — it swaps back to the main page first, then
// the scroll runs once that page's sections exist in the DOM.
function Navbar({ onNavigate, onOpenPortfolio }) {
  const goTo = (href) => {
    if (onNavigate) onNavigate()
    requestAnimationFrame(() => {
      if (href === '#home') {
        scrollToTop()
      } else {
        scrollToId(href)
      }
    })
  }

  const handleLogoClick = (event) => {
    event.preventDefault()
    goTo('#home')
  }

  const handleNavClick = (event, href) => {
    event.preventDefault()
    if (href === '#/portfolio') {
      onOpenPortfolio?.()
      return
    }
    goTo(href)
  }

  return (
    <header className="pointer-events-none fixed top-0 z-50 w-full">
      <nav className="flex w-full items-center px-4 py-4 sm:px-8 sm:py-5">
        {/* Left: Lujo icon (hidden on mobile so the links can sit dead center) */}
        <div className="flex flex-1 justify-start">
          <a
            href="#home"
            onClick={handleLogoClick}
            aria-label="LujoVisuals home"
            className="pointer-events-auto hidden transition-transform hover:scale-105 sm:block"
          >
            <img
              src="/favicon.svg"
              alt="LujoVisuals"
              className="h-11 w-11 rounded-xl shadow-md"
            />
          </a>
        </div>

        {/* Center: links in a floating pill */}
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-neutral-200/80 bg-white/80 p-1.5 shadow-lg shadow-neutral-900/5 backdrop-blur-md">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-900 hover:text-white sm:px-5"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: empty, balances the icon */}
        <div className="flex-1"></div>
      </nav>
    </header>
  )
}

export default Navbar
