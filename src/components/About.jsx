import headshotUrl from '../Assets/Media (for website)/Headshot.JPG'
import { Rings, Glow } from './Decor'
import MountainScene from './MountainScene'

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
      className="relative isolate flex min-h-screen scroll-mt-16 flex-col items-center justify-center gap-12 overflow-hidden bg-neutral-50 px-6 py-24 text-center lg:flex-row lg:gap-16 lg:text-left"
    >
      <Rings className="-left-48 top-1/2 h-[36rem] w-[36rem] -translate-y-1/2" />
      <Glow className="left-[20%] top-1/3 h-80 w-80" color="rgba(214,170,120,0.12)" />
      <div className="relative shrink-0">
        <MountainScene
          variant="tall"
          className="bottom-[8rem] left-1/2 h-[16.25rem] w-[26rem] -translate-x-1/2 sm:bottom-[10.4rem] sm:h-[21.25rem] sm:w-[34rem] lg:hidden"
        />
        <MountainScene
          variant="wide"
          className="bottom-[-1.5rem] right-0 hidden h-[30rem] w-[40rem] lg:block"
        />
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
          I'm Peter Nguyen, a Miami-based videographer and photographer and the founder of LujoVisuals. I came to this from <strong className="font-semibold text-neutral-900">engineering</strong>, so the technical details come built in: clean audio, good light, files delivered on time. But I'm a <strong className="font-semibold text-neutral-900">storyteller</strong> first. Every shoot starts with what the video is for and how it should feel, and I shoot with an artist's eye to get there. Most weeks I'm covering <strong className="font-semibold text-neutral-900">conferences and corporate events</strong>, filming listings for <strong className="font-semibold text-neutral-900">real estate agents</strong>, and making <strong className="font-semibold text-neutral-900">testimonial and brand videos</strong> for local businesses. When I'm not on a job, I'm climbing, hiking and filming outdoors, and I'd love to bring that same energy to adventure and outdoor brands. <strong className="font-semibold text-neutral-900">One person for photo and video</strong>, from the first call to the final delivery.
        </p>
      </div>
    </section>
  )
}

export default About
