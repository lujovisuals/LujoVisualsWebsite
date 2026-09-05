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

// Every project defaults to a "Photos" tag. List a project here as
// 'photo-video' to tag it "Photo/Video" instead, once it actually has
// video content alongside the photos.
const MEDIA_TYPES = {}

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

export const PROJECTS = Array.from(projectsByFolder.entries()).map(
  ([name, images]) => ({
    id: name.toLowerCase().replace(/\s+/g, '-'),
    name,
    thumbnail: thumbnailsByFolder.get(name) || images[0],
    images,
    description:
      DESCRIPTIONS[name] ||
      `A behind-the-scenes look at ${name}, captured by LujoVisuals.`,
    mediaTag: MEDIA_TYPES[name] === 'photo-video' ? 'Photo/Video' : 'Photos',
  }),
)
