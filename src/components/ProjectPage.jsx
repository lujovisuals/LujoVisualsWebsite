function ProjectPage({ project, onBack }) {
  return (
    <main className="min-h-screen bg-white px-6 pb-24 pt-32">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={onBack}
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <span aria-hidden="true">&larr;</span> Back to Portfolio
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
            Featured Project
          </p>
          <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            {project.mediaTag}
          </span>
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-500">
          {project.description}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {project.images.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`${project.name} photo ${index + 1}`}
              className="w-full rounded-2xl object-cover shadow-sm"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </main>
  )
}

export default ProjectPage
