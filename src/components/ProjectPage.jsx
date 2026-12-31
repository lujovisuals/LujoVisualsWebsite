function ProjectPage({ project, onBack }) {
  return (
    <main className="min-h-screen bg-white px-6 pb-24 pt-32">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={onBack}
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <span aria-hidden="true">&larr;</span> Back
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
            Featured Project
          </p>
          <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white">
            {project.mediaTag}
          </span>
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-500">
          {project.description}
        </p>

        {project.videos.length > 0 && (
          <div
            className={`mt-14 grid grid-cols-1 gap-6 ${
              project.videos.length > 1 ? 'sm:grid-cols-2' : ''
            } ${
              project.videos.every((v) => v.shape === 'vertical')
                ? 'mx-auto max-w-3xl'
                : ''
            }`}
          >
            {project.videos.map((video) => (
              <figure
                key={video.id}
                className={
                  video.shape === 'vertical'
                    ? 'mx-auto w-full max-w-sm'
                    : project.videos.length === 1 && video.shape === 'square'
                      ? 'mx-auto w-full max-w-xl'
                      : undefined
                }
              >
                <div
                  className={`relative w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-sm ${
                    video.shape === 'vertical'
                      ? 'aspect-[9/16]'
                      : video.shape === 'square'
                        ? 'aspect-square'
                        : 'aspect-video'
                  }`}
                >
                  <iframe
                    src={video.embedUrl}
                    title={`${project.name}: ${video.title}`}
                    className="absolute inset-0 h-full w-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-neutral-500">
                  {video.title}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {/* Masonry: photos stack in two columns at their own shape, so mixed
            vertical and horizontal shots fit together with no empty gaps. */}
        <div className="mt-14 columns-1 gap-6 sm:columns-2">
          {project.images.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`${project.name} photo ${index + 1}`}
              className="mb-6 block w-full break-inside-avoid rounded-2xl shadow-sm"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </main>
  )
}

export default ProjectPage
