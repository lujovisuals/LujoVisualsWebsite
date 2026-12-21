const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#featured' },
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
function Navbar({ onNavigate }) {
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
    goTo(href)
  }

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md">
      <nav className="flex w-full items-center px-8 py-6">
        {/* Left: Logo (hidden on mobile so the links can sit dead center) */}
        <div className="flex-1 flex justify-start">
          <a
            href="#home"
            onClick={handleLogoClick}
            className="hidden text-lg font-medium tracking-tight text-neutral-900 sm:block"
          >
            LUJO<span className="font-light text-neutral-400">VISUALS</span>
          </a>
        </div>

        {/* Center: Links */}
        <div className="flex gap-8 justify-center items-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-neutral-800 transition-colors hover:text-neutral-500"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: empty, balances the logo */}
        <div className="flex-1"></div>
      </nav>
    </header>
  )
}

export default Navbar
