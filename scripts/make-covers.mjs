// Builds portfolio card covers from a moment in a video.
// Reads scripts/covers.json, grabs that frame from _raw-videos with ffmpeg,
// crops it to the 4:5 card shape and saves it to Portfolio Thumbnails.
import { execFileSync } from 'node:child_process'
import { readFileSync, existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

// fileURLToPath turns %20 back into spaces (the folder is "Lujo Visuals LLC").
const root = fileURLToPath(new URL('..', import.meta.url))
const covers = JSON.parse(readFileSync(join(root, 'scripts/covers.json'), 'utf8'))
const outDir = join(root, 'src/Assets/Portfolio Thumbnails')

const toSeconds = (t) =>
  String(t).split(':').reduce((total, part) => total * 60 + Number(part), 0)

// Undo any squeezed (anamorphic) pixels first, then center-crop to 4:5.
const filter = [
  'scale=trunc(iw*sar/2)*2:ih',
  'setsar=1',
  "crop='min(iw,ih*4/5)':'min(ih,iw*5/4)'",
  'scale=-2:900',
].join(',')

// Some ffmpeg builds (e.g. Homebrew's) leave out the WebP encoder.
// Use WebP when it's there, otherwise fall back to JPG. The site accepts both.
const encoders = execFileSync('ffmpeg', ['-hide_banner', '-encoders'], { encoding: 'utf8' })
const format = /\blibwebp\b/.test(encoders)
  ? { ext: 'webp', args: ['-c:v', 'libwebp', '-quality', '82'] }
  : { ext: 'jpg', args: ['-q:v', '3'] }

let failed = 0
for (const [name, { video, time }] of Object.entries(covers)) {
  if (name.startsWith('_')) continue
  const input = join(root, '_raw-videos', video)
  if (!existsSync(input)) {
    console.log(`✗ ${name}: can't find _raw-videos/${video}`)
    failed++
    continue
  }
  const output = join(outDir, `${name}.${format.ext}`)
  try {
    execFileSync('ffmpeg', [
      '-v', 'error', '-y', '-ss', String(toSeconds(time)), '-i', input,
      '-frames:v', '1', '-vf', filter, ...format.args, output,
    ])
    // Remove an older cover for the same project in the other format,
    // so the site doesn't pick up the stale one.
    for (const ext of ['webp', 'jpg', 'jpeg', 'png']) {
      if (ext !== format.ext) rmSync(join(outDir, `${name}.${ext}`), { force: true })
    }
    console.log(`✓ ${name}: frame at ${time} from ${video} (${format.ext})`)
  } catch (error) {
    console.log(`✗ ${name}: ffmpeg failed (${error.message.split('\n')[0]})`)
    failed++
  }
}
process.exit(failed ? 1 : 0)
