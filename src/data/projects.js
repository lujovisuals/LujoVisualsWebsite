// Auto-discovers every project folder under `src/Assets/Portfolio Photos`
// and builds a project entry for each one: folder name -> project name,
// all images -> gallery. Thumbnails come from `Portfolio Thumbnails`
// (small dedicated crops, one per folder) so the homepage/portfolio grid
// doesn't have to download full-size gallery images just to show a card.
const rawImages = import.meta.glob(
  '../Assets/Portfolio Photos/*/*.{jpg,jpeg,JPG,JPEG,png,PNG,webp,WEBP}',
  { eager: true, import: 'default' },
)

const rawThumbnails = import.meta.glob(
  '../Assets/Portfolio Thumbnails/*.{jpg,jpeg,JPG,JPEG,png,PNG,webp,WEBP}',
  { eager: true, import: 'default' },
)

const thumbnailsByFolder = new Map()
Object.entries(rawThumbnails).forEach(([path, url]) => {
  const match = path.match(/Portfolio Thumbnails\/(.+)\.\w+$/)
  if (!match) return
  thumbnailsByFolder.set(match[1], url)
})

// Hand-written blurb per project. Falls back to a generic line for any
// folder that isn't listed here, so new project folders still work.
// Display titles shown on cards and project pages. The key is the
// project's folder/file name (kept as-is so links and covers keep
// working); the value is what visitors read. Anything not listed shows
// its folder name.
const TITLES = {
  'Global Family Office Investment Summit': 'Family Office Investment Summit',
  'Real Estate': 'Coral Gables Listing Films',
  'Doctor Dental Conference': 'Dental Conference Keynote',
  'FTC Solar': 'FTC Solar Product Showcase',
  'Renegade Insurance': 'Renegade Insurance Testimonial',
  Snappt: 'Snappt Testimonial',
  'Vivo Smartphone Photoshoot': 'Vivo Street Fashion Shoot',
  AmigosMeet: 'AmigosMeet Social Club Events',
  'Bridal Shower': 'Golden Hour Bridal Shower',
  'Crypto Monday': 'Crypto Monday Fintech Meetup',
  'Droidcon Orlando': 'Droidcon + Fluttercon Orlando',
  'Tissue World Miami': 'Tissue World Miami Trade Show',
  'Hogar Property Management': 'Hogar Property Management Reels',
}

const DESCRIPTIONS = {
  'Hogar Property Management':
    'An ongoing series of social reels for Hogar, a Miami short-term rental management company: brand intros, neighborhood walks, drone property tours, behind-the-scenes crew days and owner-results explainers.',
  'Droidcon Orlando':
    'Event photography for droidcon + Fluttercon USA in Orlando: keynotes, panels, live podcast sessions, sponsor booths and the energy between talks.',
  'Biostimulants World Congress':
    'Conference coverage at the Biostimulants World Congress in Sacramento: keynotes and panels, award presentations, partnership signings and a packed exhibit hall.',
  'Tissue World Miami':
    'Trade show coverage for Tissue World Miami: conference sessions, exhibitor booths and networking across the show floor.',
  'Amira Dental Retreat':
    'Dr. Calin Pop teaching dental photography at the Amira Aesthetics Dental Retreat: live demos on stage, an engaged room of dentists and moments from the event.',
  'Real Estate':
    'Two cinematic listing films for a home in Coral Gables: a full home tour and a walkthrough, made to help the listing stand out online.',
  'SW 83rd Ave Home':
    'Bright HDR photography for a renovated two-story home in Westchester: curb appeal, a tropical backyard, open living spaces, the kitchen, bedrooms and spa-style baths.',
  'SW 79th St Renovation':
    'Drone, exterior and interior photography for a freshly renovated single-story home in southwest Miami, from overhead lot views to the new kitchen and baths.',
  'SW 19th St Bungalow':
    'Listing photography for a classic Miami bungalow: the front facade, a lush backyard with patio and garden, a sunlit family room, bedrooms and updated baths.',
  'Miami Swim Week':
    'Runway and backstage coverage from Miami Swim Week at Paraiso: the looks, the models and the energy behind the curtain.',
  AmigosMeet:
    'Community content for a Miami social club, from salsa nights under the Underline to group walks through the city.',
  'Vivo Smartphone Photoshoot':
    'Behind the scenes of a street fashion shoot in Miami Beach, captured for a smartphone brand.',
  'Bridal Shower':
    'A soft, golden-hour celebration full of candid laughter — from the first toast to the last slice of cake, captured as it happened.',
  'Crypto Monday':
    "Behind the scenes of a fast-moving fintech meetup, blending stage energy, panel highlights, and candid networking moments.",
  'Doctor Dental Conference':
    'Professional coverage of a dental industry conference, from keynote talks and panel discussions to the busy expo floor.',
  'FTC Solar':
    'Corporate event photography for a solar energy leader — product showcases, team portraits, and on-site highlights.',
  'Renegade Insurance':
    'A client testimonial for Renegade Insurance: Frank Lazzara shares his experience in his own words, filmed and edited to build trust with new customers.',
  Snappt:
    'A customer testimonial for Snappt: Joe tells his story on camera, shot and edited as a clean, credible interview.',
  'Global Family Office Investment Summit':
    'An elegant, editorial look at a summit for global investors — panels, receptions, and the quiet moments in between.',
}

// Videos hosted on Livid (livid.com) or YouTube. For Livid, `id` is the
// part after /watch/. For YouTube, add `host: 'youtube'` and use the part
// after youtu.be/.
// `shape` sets the player's aspect ratio to match the video:
// 'wide' (16:9), 'vertical' (9:16) or 'square' (1:1).
// A project here with no photo folder still gets its own card and page,
// as long as it has a thumbnail in `Portfolio Thumbnails`.
const VIDEOS = {
  'Real Estate': [
    { title: 'Coral Gables home tour', id: '5bFLd91G5jw', host: 'youtube', shape: 'wide' },
    { title: 'Coral Gables listing walkthrough', id: '5wDn2ZRmdL0', host: 'youtube', shape: 'wide' },
  ],
  'Global Family Office Investment Summit': [
    { title: 'Summit highlight film', id: '80zxOAMi2oIo', shape: 'wide' },
  ],
  'Doctor Dental Conference': [
    { title: 'Dr. Calin Pop speaking engagement', id: 'B9NFg_4gf9P9', shape: 'wide' },
  ],
  'FTC Solar': [
    { title: 'FTC Solar LinkedIn video', id: 'BP6pi2YI-Xes', shape: 'wide' },
  ],
  'Bridal Shower': [
    { title: 'Bridal shower recap', id: 'EfBbXA5ORer7', shape: 'vertical' },
  ],
  'Miami Swim Week': [
    { title: 'Fashion show', id: '3fjlfFCAjYQf', shape: 'vertical' },
    { title: 'Backstage', id: 'UKEmGWvsfyhf', shape: 'vertical' },
  ],
  AmigosMeet: [
    { title: 'Salsa night', id: 'ma-J4yrZdiEY', shape: 'vertical' },
    { title: 'Community walk', id: 'w5jmXVsPSKH_', shape: 'vertical' },
  ],
  'Hogar Property Management': [
    { title: 'Hogar intro', id: '_0KAL-awFLRE', shape: 'vertical' },
    { title: 'Property damage, by the numbers', id: '5bi2Qm6szLuK', shape: 'vertical' },
    { title: 'Little Havana', id: 'Kn2bOL_PxpWy', shape: 'vertical' },
    { title: 'Behind the scenes: cleaning crew', id: '-CTt5r0lyExB', shape: 'vertical' },
    { title: 'Vizcaya location tour', id: '2OoQKO-OcjhP', shape: 'vertical' },
    { title: 'Raising the nightly rate', id: 'W8fSba9xYfUT', shape: 'vertical' },
    { title: 'Owner results: P&L', id: 'JzPvpbhWHAut', shape: 'vertical' },
    { title: 'Life at Vizcaya', id: '5XzP9aP3K44P', shape: 'vertical' },
  ],
  'Vivo Smartphone Photoshoot': [
    { title: 'Behind the scenes', id: 'Pw5T2TK4vOw', host: 'youtube', shape: 'wide' },
  ],
  'Renegade Insurance': [
    { title: 'Frank Lazzara testimonial', id: '9rDlMURXlnA', host: 'youtube', shape: 'wide' },
  ],
  Snappt: [
    { title: 'Joe testimonial', id: 'fwKu4YR4AJa5', shape: 'wide' },
  ],
}

// Where each card cover is cropped when the card is wider than the
// image (phones show landscape cards). First value = left/right,
// second = up/down: '50% 0%' keeps the top, '50% 100%' keeps the bottom.
// Anything not listed is centered ('50% 50%').
const COVER_POSITION = {
  'Miami Swim Week': '50% 0%',
}

// Category for the filter buttons on the Portfolio page.
// Anything not listed here shows up under "Other".
const CATEGORIES = {
  'Global Family Office Investment Summit': 'Conferences',
  'Doctor Dental Conference': 'Conferences',
  'Crypto Monday': 'Conferences',
  'Droidcon Orlando': 'Conferences',
  'Biostimulants World Congress': 'Conferences',
  'Tissue World Miami': 'Conferences',
  'Amira Dental Retreat': 'Conferences',
  'Bridal Shower': 'Events',
  AmigosMeet: 'Events',
  'Real Estate': 'Real Estate',
  'Hogar Property Management': 'Real Estate',
  'SW 83rd Ave Home': 'Real Estate',
  'SW 79th St Renovation': 'Real Estate',
  'SW 19th St Bungalow': 'Real Estate',
  'Miami Swim Week': 'Brand & Fashion',
  'Vivo Smartphone Photoshoot': 'Brand & Fashion',
  'FTC Solar': 'Corporate & Testimonials',
  'Renegade Insurance': 'Corporate & Testimonials',
  Snappt: 'Corporate & Testimonials',
}

// Order of the filter buttons.
export const CATEGORY_ORDER = ['Conferences', 'Events', 'Real Estate', 'Corporate & Testimonials', 'Brand & Fashion', 'Other']

// How many projects the homepage shows before "View all work".
export const FEATURED_COUNT = 9

// Order of the portfolio cards. Anything not listed goes at the end.
const ORDER = [
  // Home page shows the first 9 (FEATURED_COUNT); the rest are on the Portfolio page.
  'Miami Swim Week',
  'Amira Dental Retreat',
  'Droidcon Orlando',
  'Renegade Insurance',
  'Vivo Smartphone Photoshoot',
  'AmigosMeet',
  'Bridal Shower',
  'Hogar Property Management',
  'SW 83rd Ave Home',
  'Biostimulants World Congress',
  'FTC Solar',
  'Tissue World Miami',
  'Real Estate',
  'Snappt',
  'SW 79th St Renovation',
  'SW 19th St Bungalow',
  'Doctor Dental Conference',
  'Crypto Monday',
  'Global Family Office Investment Summit',
]

const projectsByFolder = new Map()

Object.entries(rawImages)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, undefined, { numeric: true }))
  .forEach(([path, url]) => {
    const match = path.match(/Portfolio Photos\/([^/]+)\//)
    if (!match) return
    const folderName = match[1]
    if (!projectsByFolder.has(folderName)) {
      projectsByFolder.set(folderName, [])
    }
    projectsByFolder.get(folderName).push(url)
  })

// Video-only projects (no photo folder) still need an entry.
Object.keys(VIDEOS).forEach((name) => {
  if (!projectsByFolder.has(name) && thumbnailsByFolder.has(name)) {
    projectsByFolder.set(name, [])
  }
})

const rank = (name) => {
  const index = ORDER.indexOf(name)
  return index === -1 ? ORDER.length : index
}

export const PROJECTS = Array.from(projectsByFolder.entries())
  .sort(([a], [b]) => rank(a) - rank(b))
  .map(([name, images]) => ({
    id: name.toLowerCase().replace(/\s+/g, '-'),
    name: TITLES[name] || name,
    thumbnail: thumbnailsByFolder.get(name) || images[0],
    images,
    videos: (VIDEOS[name] || []).map((video) => ({
      ...video,
      embedUrl:
        video.host === 'youtube'
          ? `https://www.youtube-nocookie.com/embed/${video.id}?rel=0`
          : `https://livid.com/embed/${video.id}`,
    })),
    category: CATEGORIES[name] || 'Other',
    coverPosition: COVER_POSITION[name] || '50% 50%',
    description:
      DESCRIPTIONS[name] ||
      `A behind-the-scenes look at ${TITLES[name] || name}, captured by LujoVisuals.`,
    // Tag shown on each portfolio card, worked out from what the project has.
    mediaTag:
      images.length && VIDEOS[name]
        ? 'Photo/Video'
        : VIDEOS[name]
          ? 'Video'
          : 'Photos',
  }))
