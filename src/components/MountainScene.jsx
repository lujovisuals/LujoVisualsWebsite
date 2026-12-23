// Hand-drawn mountain scene that sits behind the headshot in About.
// Everything moves at about 3 frames per second, like a stop-motion
// sketch: the pencil lines "boil" (3 slightly different drawings swap),
// and the birds flap and drift in steps. Turned off for visitors who
// ask their device for reduced motion.

const INK = 'rgba(24,37,50,0.6)'

// Two drawings of the same range. "wide" (560 x 400) keeps the tall peaks
// on the left, for desktop where the scene sits left of the photo.
// "tall" (400 x 560) pushes the peaks up so they rise above the photo,
// for phones and narrow windows where the scene is centered behind it.
const SCENES = {
  wide: {
    w: 560, h: 400, ground: 382,
    ridge: [
      [0, 330], [40, 280], [70, 300], [130, 120], [160, 160], [195, 55],
      [235, 130], [265, 105], [300, 190], [350, 150], [400, 220], [450, 185],
      [500, 240], [560, 220],
    ],
    back: [[0, 345], [90, 235], [150, 262], [230, 170], [310, 232], [400, 165], [480, 245], [560, 255]],
    snow: [
      [[176, 92], [195, 55], [214, 96], [204, 88], [195, 100], [186, 90]],
      [[117, 146], [130, 120], [145, 145], [137, 140], [130, 150], [123, 141]],
    ],
    birds: [
      { top: '6%', scale: 1.3, dur: 26, delay: -4 },
      { top: '14%', scale: 1, dur: 31, delay: -12 },
      { top: '3%', scale: 0.8, dur: 36, delay: -22 },
    ],
  },
  tall: {
    w: 480, h: 300, ground: 292,
    ridge: [
      [0, 292], [35, 190], [60, 205], [100, 95], [130, 130], [170, 40],
      [205, 85], [240, 58], [275, 88], [310, 36], [350, 130], [380, 95],
      [420, 205], [445, 190], [480, 292],
    ],
    back: [[10, 292], [70, 170], [130, 200], [200, 110], [260, 150], [330, 100], [400, 175], [470, 292]],
    snow: [
      [[153, 66], [170, 40], [187, 68], [178, 62], [170, 72], [162, 63]],
      [[293, 62], [310, 36], [328, 66], [318, 60], [310, 70], [301, 61]],
    ],
    birds: [
      { top: '0%', scale: 1.1, dur: 20, delay: -3 },
      { top: '9%', scale: 0.85, dur: 24, delay: -11 },
      { top: '30%', scale: 1, dur: 28, delay: -17 },
    ],
  },
}

// Small deterministic wobble so each frame looks redrawn by hand.
function jitter(points, seed, amount = 2.2) {
  return points.map(([x, y], i) => {
    const n = Math.sin(seed * 12.9 + i * 78.2) * 43758.5
    const m = Math.sin(seed * 39.3 + i * 11.7) * 24634.6
    return [x + (n - Math.floor(n) - 0.5) * amount * 2, y + (m - Math.floor(m) - 0.5) * amount * 2]
  })
}
const toPath = (pts) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')

function framesFor(sc) {
  const g = sc.ground
  return [1, 2, 3].map((seed) => ({
    ridge: toPath(jitter(sc.ridge, seed)),
    back: toPath(jitter(sc.back, seed + 10, 1.6)),
    snow: sc.snow.map((p) => toPath(jitter(p, seed + 20, 1.2))),
    ground: toPath(jitter([[0, g], [sc.w * 0.25, g - 4], [sc.w * 0.5, g + 2], [sc.w * 0.75, g - 5], [sc.w, g]], seed + 30, 1.5)),
  }))
}
const FRAMES = { wide: framesFor(SCENES.wide), tall: framesFor(SCENES.tall) }

// Bird: two wing poses, swapped at 3 fps.
const WINGS_UP = 'M-9 -3 Q-4 -7 0 0 Q4 -7 9 -3'
const WINGS_DOWN = 'M-9 2 Q-4 -2 0 0 Q4 -2 9 2'

export default function MountainScene({ className = '', variant = 'wide' }) {
  const sc = SCENES[variant]
  return (
    <div aria-hidden="true" className={`mountain-scene pointer-events-none absolute -z-10 ${className}`}>
      <style>{`
        .mountain-scene .ms-frame { opacity: 0; animation: ms-boil 1s steps(1, end) infinite; }
        .mountain-scene .ms-frame:nth-child(2) { animation-delay: -0.667s; }
        .mountain-scene .ms-frame:nth-child(3) { animation-delay: -0.333s; }
        @keyframes ms-boil { 0% { opacity: 1 } 33.34% { opacity: 0 } 100% { opacity: 0 } }

        .mountain-scene .ms-bird { position: absolute; left: 0; width: 100%;
}
        @keyframes ms-drift {
          0% { transform: translate(-8%, 0) } 25% { transform: translate(22%, -6px) }
          50% { transform: translate(50%, 3px) } 75% { transform: translate(78%, -4px) }
          100% { transform: translate(108%, 0) } }
        .mountain-scene .ms-up { animation: ms-flap 0.667s steps(1, end) infinite; }
        .mountain-scene .ms-down { animation: ms-flap 0.667s steps(1, end) infinite reverse; }
        @keyframes ms-flap { 0% { opacity: 1 } 50% { opacity: 0 } 100% { opacity: 0 } }

        @media (prefers-reduced-motion: reduce) {
          .mountain-scene * { animation: none !important; }
          .mountain-scene .ms-frame:first-child, .mountain-scene .ms-up { opacity: 1; }
          .mountain-scene .ms-bird { transform: translate(40%, 0); }
        }
      `}</style>

      <svg viewBox={`0 0 ${sc.w} ${sc.h}`} preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full" fill="none"
        stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        {FRAMES[variant].map((f, i) => (
          <g key={i} className="ms-frame">
            <path d={f.back} strokeWidth="1.4" strokeDasharray="5 6" opacity="0.6" />
            <path d={f.ridge} strokeWidth="2" />
            {f.snow.map((d, j) => <path key={j} d={d} strokeWidth="1.5" />)}
            <path d={f.ground} strokeWidth="1.6" />
          </g>
        ))}
      </svg>

      {sc.birds.map((b, i) => (
        <div key={i} className="ms-bird" style={{ top: b.top, animation: `ms-drift ${b.dur}s steps(${b.dur * 3}) ${b.delay}s infinite` }}>
          <svg viewBox="-10 -8 20 12" style={{ width: 22 * b.scale, height: 14 * b.scale, overflow: 'visible' }}
            fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round">
            <path className="ms-up" d={WINGS_UP} />
            <path className="ms-down" d={WINGS_DOWN} />
          </svg>
        </div>
      ))}
    </div>
  )
}
