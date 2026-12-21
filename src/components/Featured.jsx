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
<<<<<<< Updated upstream
=======
      <p className="mt-5 max-w-xl text-base text-neutral-500">
        Conferences, corporate events, celebrations and brand work from across
        South Florida, plus the outdoor and adventure projects I shoot for the
        love of it. Tap a project to watch the film and see the full gallery.
      </p>
      <a
        href="https://drive.google.com/drive/folders/1BVP423xyWnq6bn1kRFI0w5WLvjAt2Gi4?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-block rounded-full border border-neutral-300 px-8 py-3.5 text-sm font-semibold text-neutral-900 transition-transform hover:scale-105 hover:border-neutral-900"
      >
        See More on Google Drive
      </a>
>>>>>>> Stashed changes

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
<<<<<<< Updated upstream
            <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-sm">
              {project.mediaTag}
            </span>
=======
            {project.videos.length > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                &#9654; Video
              </span>
            )}
>>>>>>> Stashed changes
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
