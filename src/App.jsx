import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import FloatingContactButton from './components/FloatingContactButton'
import ContactModal from './components/ContactModal'
import Home from './components/Home'
import Featured from './components/Featured'
import About from './components/About'
<<<<<<< Updated upstream
import Faq from './components/Faq'
=======
import Services from './components/Services'
>>>>>>> Stashed changes
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'
import { PROJECTS } from './data/projects'

// A project view gets its own hash (e.g. #/project/bridal-shower) pushed
// onto browser history, so the back/forward buttons work even though
// this is otherwise a single-page app with no router.
const projectHash = (id) => `#/project/${id}`

function projectFromHash(hash) {
  const match = hash.match(/^#\/project\/(.+)$/)
  if (!match) return null
  return PROJECTS.find((p) => p.id === match[1]) || null
}

function App() {
  const [activeProject, setActiveProject] = useState(() =>
    projectFromHash(window.location.hash),
  )
  const [contactOpen, setContactOpen] = useState(false)

  // Sync state with the browser's actual back/forward navigation.
  useEffect(() => {
    const onPopState = (event) => {
      const projectId = event.state?.projectId
      const project = projectId
        ? PROJECTS.find((p) => p.id === projectId)
        : null
      setActiveProject(project)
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

  const handleBackToMain = () => {
    setActiveProject(null)
    if (window.history.state?.projectId) {
      // Consume the history entry we pushed when opening the project,
      // so the back button doesn't just re-open it.
      window.history.back()
    } else if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onNavigate={activeProject ? handleBackToMain : undefined} />

      {activeProject ? (
        <ProjectPage project={activeProject} onBack={handleBackToMain} />
      ) : (
        <main>
          <Home onOpenContact={() => setContactOpen(true)} />
          <Featured onSelectProject={handleSelectProject} />
          <Services onOpenContact={() => setContactOpen(true)} />
          <About />
          <Faq />
          <Contact onOpenContact={() => setContactOpen(true)} />
        </main>
      )}
      {!activeProject && <Footer />}

      <FloatingContactButton
        onOpenContact={() => setContactOpen(true)}
        forceVisible={Boolean(activeProject)}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  )
}

export default App
