import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import FloatingContactButton from './components/FloatingContactButton'
import ContactModal from './components/ContactModal'
import Home from './components/Home'
import Featured from './components/Featured'
import About from './components/About'
import Faq from './components/Faq'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'
import PortfolioPage from './components/PortfolioPage'
import { PROJECTS } from './data/projects'

// A project view gets its own hash (e.g. #/project/bridal-shower) pushed
// onto browser history, so the back/forward buttons work even though
// this is otherwise a single-page app with no router.
const projectHash = (id) => `#/project/${id}`
const PORTFOLIO_HASH = '#/portfolio'

function projectFromHash(hash) {
  const match = hash.match(/^#\/project\/(.+)$/)
  if (!match) return null
  return PROJECTS.find((p) => p.id === match[1]) || null
}

const cleanUrl = () => window.location.pathname + window.location.search

function App() {
  const [activeProject, setActiveProject] = useState(() =>
    projectFromHash(window.location.hash),
  )
  const [onPortfolio, setOnPortfolio] = useState(
    () => window.location.hash === PORTFOLIO_HASH,
  )
  const [contactOpen, setContactOpen] = useState(false)

  // Sync state with the browser's actual back/forward navigation.
  useEffect(() => {
    const onPopState = (event) => {
      // A plain section link like #services isn't a page change: let the
      // browser scroll to it and leave the current view alone.
      const hash = window.location.hash
      if (!event.state && hash && !hash.startsWith('#/')) return

      const projectId = event.state?.projectId
      const project = projectId
        ? PROJECTS.find((p) => p.id === projectId)
        : projectFromHash(window.location.hash)
      setActiveProject(project || null)
      setOnPortfolio(
        event.state?.page === 'portfolio' || window.location.hash === PORTFOLIO_HASH,
      )
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const handleSelectProject = (project) => {
    setActiveProject(project)
    window.scrollTo({ top: 0, behavior: 'instant' })
    window.history.pushState({ projectId: project.id }, '', projectHash(project.id))
  }

  const openPortfolio = () => {
    setActiveProject(null)
    setOnPortfolio(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (window.location.hash !== PORTFOLIO_HASH) {
      window.history.pushState({ page: 'portfolio' }, '', PORTFOLIO_HASH)
    }
  }

  // "Back" from a project returns to wherever it was opened from
  // (the homepage or the Portfolio page).
  const handleBackFromProject = () => {
    if (window.history.state?.projectId) {
      window.history.back()
    } else {
      setActiveProject(null)
      window.history.replaceState(null, '', onPortfolio ? PORTFOLIO_HASH : cleanUrl())
    }
  }

  const handleBackFromPortfolio = () => {
    if (window.history.state?.page === 'portfolio') {
      window.history.back()
    } else {
      setOnPortfolio(false)
      window.history.replaceState(null, '', cleanUrl())
    }
  }

  // Used by the top menu to get back to the homepage sections.
  const goHome = () => {
    setActiveProject(null)
    setOnPortfolio(false)
    if (window.location.hash) {
      window.history.pushState(null, '', cleanUrl())
    }
  }

  const onHome = !activeProject && !onPortfolio

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        onNavigate={onHome ? undefined : goHome}
        onOpenPortfolio={openPortfolio}
      />

      {activeProject ? (
        <ProjectPage project={activeProject} onBack={handleBackFromProject} />
      ) : onPortfolio ? (
        <PortfolioPage
          onSelectProject={handleSelectProject}
          onBack={handleBackFromPortfolio}
        />
      ) : (
        <main>
          <Home onOpenContact={() => setContactOpen(true)} />
          <Featured onSelectProject={handleSelectProject} onViewAll={openPortfolio} />
          <Services onOpenContact={() => setContactOpen(true)} />
          <About />
          <Faq />
          <Contact onOpenContact={() => setContactOpen(true)} />
        </main>
      )}
      {onHome && <Footer />}

      <FloatingContactButton
        onOpenContact={() => setContactOpen(true)}
        forceVisible={!onHome}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  )
}

export default App
