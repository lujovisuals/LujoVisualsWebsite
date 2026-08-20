import { PROJECTS } from '../data/projects'

function Featured({ onSelectProject }) {
  return (
    <section
      id="featured"
      className="flex min-h-screen scroll-mt-16 flex-col items-center justify-center bg-neutral-50 px-6 py-24 text-center"
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
        Featured Projects
      </p>
      <h2 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Portfolio
      </h2>
      <p className="mt-5 max-w-xl text-base text-neutral-500">
        LujoVisuals offers specialized services in real estate, luxury travel, adventure brands, and lifestyle storytelling. Each project is crafted to highlight not just a location or product, but the feeling it evokes.

From cinematic FPV fly-throughs to still photography for marketing campaigns, LujoVisuals is built to move audiences and elevate brands. Explore selected projects below to see the quality and style LujoVisuals delivers
      </p>

      <div className="mt-14 grid w-full max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 text-left shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.04] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <img
              src={project.thumbnail}
              alt={project.name}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-5 text-base font-semibold text-white">
              {project.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default Featured
