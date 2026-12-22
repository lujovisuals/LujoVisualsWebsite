import { FEATURED_COUNT, PROJECTS } from '../data/projects'
import ProjectCard from './ProjectCard'
import { DotGrid } from './Decor'

function Featured({ onSelectProject, onViewAll }) {
  return (
    <section
      id="featured"
      className="relative isolate flex min-h-screen scroll-mt-16 flex-col items-center justify-center overflow-hidden bg-neutral-50 px-6 py-24 text-center"
    >
      <DotGrid />
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
        Featured Projects
      </p>
      <h2 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Portfolio
      </h2>

      <div className="mt-14 grid w-full max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
        {PROJECTS.slice(0, FEATURED_COUNT).map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>

      {PROJECTS.length > 0 && (
        <button
          type="button"
          onClick={onViewAll}
          className="mt-14 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105 hover:bg-neutral-800"
        >
          View All Work
          <span className="text-neutral-400">({PROJECTS.length})</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      )}
    </section>
  )
}

export default Featured
