function ProjectCard({ project, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group relative aspect-[4/3] w-full sm:aspect-[4/5] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 text-left shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.04] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
    >
      <img
        src={project.thumbnail}
        alt={project.name}
        style={{ objectPosition: project.coverPosition }}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
      <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-sm">
        {project.mediaTag}
      </span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <span className="text-base font-semibold leading-snug text-white">
          {project.name}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-neutral-900 shadow-md backdrop-blur-sm transition-colors group-hover:bg-white">
          View project
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </span>
      </div>
    </button>
  )
}

export default ProjectCard
