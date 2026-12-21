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
const DESCRIPTIONS = {
  'Real Estate':
    'Cinematic listing films and bright HDR photography for homes in Coral Gables and across Miami, made to help a listing stand out.',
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
  'Global Family Office Investment Summit':
    'An elegant, editorial look at a summit for global investors — panels, receptions, and the quiet moments in between.',
}

<<<<<<< Updated upstream
// Every project defaults to a "Photos" tag. List a project here as
// 'photo-video' to tag it "Photo/Video" instead, once it actually has
// video content alongside the photos.
const MEDIA_TYPES = {}
=======
// Videos hosted on Livid (livid.com) or YouTube. For Livid, `id` is the
// part after /watch/. For YouTube, add `host: 'youtube'` and use the part
// after youtu.be/.
// `shape` sets the player's aspect ratio: 'wide' (16:9) or 'square' (1:1).
// A project here with no photo folder still gets its own card and page,
// as long as it has a thumbnail in `Portfolio Thumbnails`.
const VIDEOS = {
  'Real Estate': [
    { title: 'Listing film 1', id: '5bFLd91G5jw', host: 'youtube', shape: 'wide' },
    { title: 'Listing film 2', id: '5wDn2ZRmdL0', host: 'youtube', shape: 'wide' },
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
    { title: 'Bridal shower recap', id: '_wbczBuNG437', shape: 'square' },
  ],
  'Miami Swim Week': [
    { title: 'Fashion show', id: '_n9l74d8LyTg', shape: 'square' },
    { title: 'Backstage', id: 'WmK7-Ey9BQve', shape: 'square' },
  ],
  AmigosMeet: [
    { title: 'Salsa night', id: 'jssNuElLFOUW', shape: 'square' },
    { title: 'Community walk', id: 's65hjbEFmxnF', shape: 'square' },
  ],
  'Vivo Smartphone Photoshoot': [
    { title: 'Behind the scenes', id: 'tOF7FZmQIzAq', shape: 'wide' },
  ],
}

// Order of the portfolio cards. Anything not listed goes at the end.
const ORDER = [
  'Global Family Office Investment Summit',
  'Real Estate',
  'Miami Swim Week',
  'Doctor Dental Conference',
  'FTC Solar',
  'Vivo Smartphone Photoshoot',
  'AmigosMeet',
  'Bridal Shower',
  'Crypto Monday',
]
>>>>>>> Stashed changes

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
    name,
    thumbnail: thumbnailsByFolder.get(name) || images[0],
    images,
    videos: (VIDEOS[name] || []).map((video) => ({
      ...video,
      embedUrl:
        video.host === 'youtube'
          ? `https://www.youtube-nocookie.com/embed/${video.id}?rel=0`
          : `https://livid.com/embed/${video.id}`,
    })),
    description:
      DESCRIPTIONS[name] ||
      `A behind-the-scenes look at ${name}, captured by LujoVisuals.`,
<<<<<<< Updated upstream
    mediaTag: MEDIA_TYPES[name] === 'photo-video' ? 'Photo/Video' : 'Photos',
  }),
)
=======
  }))
>>>>>>> Stashed changes
