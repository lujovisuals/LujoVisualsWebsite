import { useState } from 'react'
import { CATEGORY_ORDER, PROJECTS } from '../data/projects'
import ProjectCard from './ProjectCard'
import { DotGrid } from './Decor'

const ALL = 'All'

function PortfolioPage({ onSelectProject, onBack }) {
  const [filter, setFilter] = useState(ALL)

  // Only show filters that actually have projects in them.
  const categories = CATEGORY_ORDER.filter((c) =>
    PROJECTS.some((p) => p.category === c),
  )
  const shown =
    filter === ALL ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-neutral-50 px-6 pb-24 pt-32">
      <DotGrid fade="ellipse 80% 50% at 50% 0%" />
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={onBack}
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <span aria-hidden="true">&larr;</span> Back to Home
        </button>

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
          All Work
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Portfolio
        </h1>

        <div className="mt-8 flex flex-wrap gap-2">
          {[ALL, ...categories].map((category) => {
            const count =
              category === ALL
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900'
                }`}
              >
                {category}
                <span className={active ? 'ml-1.5 text-neutral-400' : 'ml-1.5 text-neutral-400'}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {shown.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
          ))}
        </div>
      </div>
    </main>
  )
}

export default PortfolioPage
