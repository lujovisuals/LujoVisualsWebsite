import { CornerMarks, GridLines, Rings } from './Decor'

const SERVICES = [
  {
    name: 'Events & Conferences',
    blurb:
      'Half-day, full-day and multi-day coverage across South Florida: highlight films, photos and speaker clips.',
    items: [
      'Half-day, full-day and multi-day coverage',
      'Highlight films and full photo galleries',
      'Speaker clips and booth content',
      'Same-day reel so you can post during the event',
    ],
  },
  {
    name: 'Real Estate',
    blurb:
      'HDR photos, cinematic walkthroughs and vertical reels that help a listing stand out.',
    items: [
      'HDR listing photos',
      'Cinematic walkthrough films',
      'Vertical reels and twilight photos',
      '24–48 hour delivery',
    ],
  },
  {
    name: 'Testimonials & Brand Stories',
    blurb:
      'Real customers and founders on camera, filmed on location in one visit and edited for web and social.',
    items: [
      'Customer testimonials with short cutdowns for social',
      'Several interviews filmed in one visit',
      'Founder and brand story films',
    ],
  },
  {
    name: 'Restaurants & Small Business',
    blurb:
      'Opening content and monthly reels so your feed never goes quiet.',
    items: [
      'Opening and launch content',
      'Short launch films and photos',
      'Monthly reels so your feed never goes quiet',
    ],
  },
]

function Services({ onOpenContact }) {
  return (
    <section
      id="services"
      className="relative isolate scroll-mt-16 overflow-hidden bg-white px-6 py-24"
    >
      <GridLines size={64} opacity={0.05} fade="ellipse 60% 45% at 50% 0%" />
      <Rings className="-right-40 top-1/3 h-[34rem] w-[34rem]" />
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
          Services
        </p>
        <h2 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          What I shoot
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-neutral-500">
          One person for photo and video, based in Miami. Tell me your date and
          what you need, and I'll send you a quote the same day.
        </p>
      </div>

      <div className="relative mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
        <CornerMarks />
        {SERVICES.map((service) => (
          <div
            key={service.name}
            className="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-7 text-left"
          >
            <h3 className="text-lg font-semibold text-neutral-900">
              {service.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-500">
              {service.blurb}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-neutral-700">
              {service.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-neutral-400">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-5xl rounded-2xl border border-dashed border-neutral-300 p-7 text-center">
        <h3 className="text-lg font-semibold text-neutral-900">
          Outdoor & adventure brands
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm text-neutral-500">
          Saltwater, Everglades, the Keys and trips further afield. If you're
          an outdoor brand shooting in Florida, I can be your local crew.
        </p>
      </div>

      <div className="mt-12 text-center">
        <button
          type="button"
          onClick={onOpenContact}
          className="inline-block rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105 hover:bg-neutral-800"
        >
          Get a Quote
        </button>
      </div>
    </section>
  )
}

export default Services
