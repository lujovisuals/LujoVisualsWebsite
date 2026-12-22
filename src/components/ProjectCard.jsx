function ProjectCard({ project, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 text-left shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.04] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
    >
      <img
        src={project.thumbnail}
        alt={project.name}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
      <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-sm">
        {project.mediaTag}
      </span>
      <span className="absolute inset-x-0 bottom-0 p-5 text-base font-semibold text-white">
        {project.name}
      </span>
    </button>
  )
}

export default ProjectCard
