import headshotUrl from '../Assets/Media (for website)/Headshot.JPG'

function About() {
  return (
    <section
      id="about"
      className="flex min-h-screen scroll-mt-16 flex-col items-center justify-center gap-12 bg-neutral-50 px-6 py-24 text-center lg:flex-row lg:gap-16 lg:text-left"
    >
      <img
        src={headshotUrl}
        alt="Founder of LujoVisuals"
        className="h-64 w-64 shrink-0 rounded-full object-cover shadow-xl sm:h-80 sm:w-80"
      />
      <div className="max-w-xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
          About Us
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
