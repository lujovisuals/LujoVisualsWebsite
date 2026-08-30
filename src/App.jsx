import { useState } from 'react'
import Navbar from './components/Navbar'
import FloatingContactButton from './components/FloatingContactButton'
import ContactModal from './components/ContactModal'
import Home from './components/Home'
import Featured from './components/Featured'
import About from './components/About'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'

function App() {
  const [activeProject, setActiveProject] = useState(null)
  const [contactOpen, setContactOpen] = useState(false)

  const handleSelectProject = (project) => {
    setActiveProject(project)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handleBackToMain = () => {
    setActiveProject(null)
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
