import headshotUrl from '../Assets/Media (for website)/Headshot.JPG'

const SOCIAL_LINKS = [
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@LujoVisuals',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.51 3.5 12 3.5 12 3.5s-7.51 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.87.56 9.38.56 9.38.56s7.51 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/lujovisuals/',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.3" />
        <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
]

function About() {
  return (
    <section
      id="about"
      className="flex min-h-screen scroll-mt-16 flex-col items-center justify-center gap-12 bg-neutral-50 px-6 py-24 text-center lg:flex-row lg:gap-16 lg:text-left"
    >
      <div className="relative shrink-0">
        <img
          src={headshotUrl}
          alt="Founder of LujoVisuals"
          className="h-80 w-64 rounded-3xl object-cover shadow-xl sm:h-[26rem] sm:w-80"
        />
        <div className="absolute bottom-4 left-4 flex gap-2">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
      <div className="max-w-xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
          About
        </p>
        <h2 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Behind LujoVisuals
        </h2>
        <p className="mt-6 text-base leading-relaxed text-neutral-500">
          Peter Nguyen is a creator, explorer, and founder of LujoVisuals. With a background in engineering and a passion for adventure, he's built a creative studio dedicated to producing breathtaking imagery. Whether flying drones through mountain passes or capturing intimate lifestyle moments, he believes every project deserves both technical precision and artistic vision. Based in Miami, he collaborates with brands, filmmakers, and storytellers who want to inspire their audiences through powerful visuals.
        </p>
      </div>
    </section>
  )
}

export default About
