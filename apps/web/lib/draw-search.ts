/**
 * Finds icons by drawing. A sketch and every icon are turned into the same kind of fingerprint (how much
 * line runs in each direction, in each part of the picture) and compared; the closest few are then laid
 * over the sketch to settle the order. Everything runs in the browser, in a few milliseconds.
 *
 * Icons are matched two ways: against their own strokes (`/sketches.json`), and, for objects people know
 * how to doodle, against how people really draw them (`/doodles.bin`, see `scripts/build-doodles.mts`).
 */

export type Point = readonly [x: number, y: number]
export type Stroke = readonly Point[]

const CELLS = 10
const DIRECTIONS = 6
/** Numbers in a fingerprint. */
export const SIZE = CELLS * CELLS * DIRECTIONS

/** Points a drawing is resampled to for its fingerprint, and for laying it over a candidate. */
const DENSE = 160
const SPARSE = 56
/** How far a line's ink spreads into the cells around it. */
const SPREAD = 0.7

/** What a match on people's doodles gives up against a match on the icon's own strokes. */
const DOODLE_HANDICAP = 0.05
/** How many icons, those whose own strokes look closest, are laid over the sketch. */
const FINALISTS = 48
/** An icon that lies over the sketch better than this (1 is perfectly) earns up to `OVERLAY_BONUS` for it. */
const OVERLAY_FLOOR = 0.55
const OVERLAY_BONUS = 1
/** Points further apart than this count as unmatched. The drawing is 1 wide. */
const MISS = 0.2
/** What a quarter turn between two lines costs, as a distance. */
const TURN = 0.15

/** Points along a drawing as flat [x, y, direction, length] rows, centred, with its longer side 1. */
type Samples = Float32Array

function sample(strokes: readonly Stroke[], count: number): Samples {
  let total = 0
  let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity]
  for (const stroke of strokes) {
    stroke.forEach(([x, y], i) => {
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
      if (i > 0) total += Math.hypot(x - stroke[i - 1]![0], y - stroke[i - 1]![1])
    })
  }
  const [width, height] = [right - left, bottom - top]
  const side = Math.max(width, height) || 1
  // halfway between keeping the proportions and stretching to a square: people get proportions wrong
  const scaleX = 1 / (side * Math.sqrt(Math.max(width / side, 0.15)))
  const scaleY = 1 / (side * Math.sqrt(Math.max(height / side, 0.15)))
  const [centreX, centreY] = [(left + right) / 2, (top + bottom) / 2]

  const step = total / count || 1
  const rows: number[] = []
  for (const stroke of strokes) {
    for (let i = 1; i < stroke.length; i++) {
      const [[x1, y1], [x2, y2]] = [stroke[i - 1]!, stroke[i]!]
      const [dx, dy] = [(x2 - x1) * scaleX, (y2 - y1) * scaleY]
      const length = Math.hypot(x2 - x1, y2 - y1)
      if (length === 0) continue
      const pieces = Math.max(1, Math.round(length / step))
      for (let k = 0; k < pieces; k++) {
        const t = (k + 0.5) / pieces
        rows.push(
          (x1 + (x2 - x1) * t - centreX) * scaleX,
          (y1 + (y2 - y1) * t - centreY) * scaleY,
          Math.atan2(dy, dx),
          Math.hypot(dx, dy) / pieces,
        )
      }
    }
  }
  return Float32Array.from(rows)
}

/** The fingerprint: line length per cell and direction, softened, with length 1 as a vector. */
export function fingerprint(strokes: readonly Stroke[]): Float32Array {
  const samples = sample(strokes, DENSE)
  const print = new Float32Array(SIZE)
  const reach = Math.ceil(2.2 * SPREAD)
  for (let s = 0; s < samples.length; s += 4) {
    const column = (samples[s]! + 0.5) * (CELLS - 1)
    const row = (samples[s + 1]! + 0.5) * (CELLS - 1)
    const turn = samples[s + 2]! / Math.PI
    const direction = (turn - Math.floor(turn)) * DIRECTIONS
    const first = Math.floor(direction) % DIRECTIONS
    const second = (first + 1) % DIRECTIONS
    const share = direction - Math.floor(direction)
    for (let j = Math.max(0, Math.floor(row) - reach); j <= Math.min(CELLS - 1, Math.ceil(row) + reach); j++) {
      for (let i = Math.max(0, Math.floor(column) - reach); i <= Math.min(CELLS - 1, Math.ceil(column) + reach); i++) {
        const ink = samples[s + 3]! * Math.exp(-((i - column) ** 2 + (j - row) ** 2) / (2 * SPREAD * SPREAD))
        const cell = (j * CELLS + i) * DIRECTIONS
        print[cell + first]! += ink * (1 - share)
        print[cell + second]! += ink * share
      }
    }
  }
  return unit(print.map(Math.sqrt))
}

/** Scales a vector to length 1. */
export function unit(vector: Float32Array): Float32Array {
  const length = Math.sqrt(likeness(vector, vector)) || 1
  return vector.map((value) => value / length)
}

/** How alike two fingerprints are, 0 to 1. */
export function likeness(a: ArrayLike<number>, b: ArrayLike<number>): number {
  let sum = 0
  for (let i = 0; i < a.length; i++) sum += a[i]! * b[i]!
  return sum
}

/** How far each point of `from` is from its nearest line in `to`, on average. `from` is moved by `fit` first. */
function gap(from: Samples, to: Samples, [scaleX, moveX, scaleY, moveY]: Fit, pairs?: number[]) {
  let sum = 0
  for (let i = 0; i < from.length; i += 4) {
    const x = from[i]! * scaleX + moveX
    const y = from[i + 1]! * scaleY + moveY
    let nearest = Infinity
    let at = 0
    for (let j = 0; j < to.length; j += 4) {
      const [dx, dy] = [x - to[j]!, y - to[j + 1]!]
      const near = Math.sqrt(dx * dx + dy * dy)
      if (near >= nearest) continue
      const distance = near + TURN * Math.abs(Math.sin(from[i + 2]! - to[j + 2]!))
      if (distance < nearest) {
        nearest = distance
        at = j
      }
    }
    if (nearest < MISS) pairs?.push(i, at)
    sum += Math.min(nearest, MISS)
  }
  return sum / (from.length / 4)
}

type Fit = [scaleX: number, moveX: number, scaleY: number, moveY: number]
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

/** How badly a sketch and an icon's strokes miss each other, both ways, once nudged and stretched to fit. */
function mismatch(sketch: Samples, icon: Samples): number {
  let fit: Fit = [1, 0, 1, 0]
  for (let round = 0; round < 2; round++) {
    const pairs: number[] = []
    gap(sketch, icon, fit, pairs)
    const next: number[] = []
    for (const axis of [0, 1]) {
      // least squares for `icon = scale * sketch + move` along this axis, pulled towards leaving it alone
      let [n, sx, sy, sxx, sxy] = [0, 0, 0, 0, 0]
      for (let p = 0; p < pairs.length; p += 2) {
        const [from, to] = [sketch[pairs[p]! + axis]!, icon[pairs[p + 1]! + axis]!]
        n++
        sx += from
        sy += to
        sxx += from * from
        sxy += from * to
      }
      if (n < 8) return MISS * 2
      const scale = clamp((sxy - (sx * sy) / n + 1) / (sxx - (sx * sx) / n + 1), 0.75, 1.33)
      next.push(scale, clamp((sy - scale * sx) / n, -0.25, 0.25))
    }
    fit = next as Fit
  }
  const [scaleX, moveX, scaleY, moveY] = fit
  const back: Fit = [1 / scaleX, -moveX / scaleX, 1 / scaleY, -moveY / scaleY]
  return gap(sketch, icon, fit) + gap(icon, sketch, back)
}

interface Entry {
  name: string
  print: Float32Array
  samples: Samples
  doodles: Float32Array[]
}

export interface DrawIndex {
  /** Icon names, closest to the sketch first. Every icon is ranked; empty for an empty sketch. */
  rank: (strokes: readonly Stroke[]) => string[]
}

/** The icons' strokes as `scripts/sketches.mjs` in the library writes them: flat [x, y, x, y, …] lists by name. */
export type Sketches = Record<string, number[][]>
/** People's doodles by icon name, as fingerprints. */
export type Doodles = ReadonlyMap<string, Float32Array[]>

const toStroke = (flat: readonly number[]): Stroke =>
  Array.from({ length: flat.length / 2 }, (_, i) => [flat[2 * i]!, flat[2 * i + 1]!] as const)

export function createDrawIndex(sketches: Sketches, doodles: Doodles = new Map()): DrawIndex {
  const entries: Entry[] = Object.entries(sketches).map(([name, flat]) => {
    const strokes = flat.map(toStroke)
    return { name, print: fingerprint(strokes), samples: sample(strokes, SPARSE), doodles: doodles.get(name) ?? [] }
  })

  return {
    rank(strokes) {
      // a dot has no direction: give a tap a tiny line, so it still counts
      const drawn = strokes.filter((s) => s.length > 0).map((s) => (s.length > 1 ? s : [s[0]!, [s[0]![0] + 0.01, s[0]![1]] as const]))
      if (drawn.length === 0) return []
      const print = fingerprint(drawn)
      const samples = sample(drawn, SPARSE)
      const candidates = entries.map((entry) => ({ entry, own: likeness(print, entry.print) }))
      candidates.sort((a, b) => b.own - a.own)
      return candidates
        .map(({ entry, own }, place) => {
          if (place < FINALISTS) {
            const overlay = 1 - mismatch(samples, entry.samples) / (2 * MISS)
            own += OVERLAY_BONUS * Math.max(0, overlay - OVERLAY_FLOOR)
          }
          const doodle = Math.max(0, ...entry.doodles.map((d) => likeness(print, d))) - DOODLE_HANDICAP
          return { name: entry.name, score: Math.max(own, doodle) }
        })
        .sort((a, b) => b.score - a.score)
        .map(({ name }) => name)
    },
  }
}

/**
 * `/doodles.bin`: a line of JSON, `[[iconName, …], …]`, one list of icons per fingerprint, then the
 * fingerprints, two values to a byte (each fingerprint scaled so its largest value is 15).
 */
export function readDoodles(buffer: ArrayBuffer): Doodles {
  const bytes = new Uint8Array(buffer)
  const end = bytes.indexOf(10)
  const names = JSON.parse(new TextDecoder().decode(bytes.subarray(0, end))) as string[][]
  const doodles = new Map<string, Float32Array[]>()
  names.forEach((icons, k) => {
    const packed = bytes.subarray(end + 1 + (k * SIZE) / 2, end + 1 + ((k + 1) * SIZE) / 2)
    const print = unit(Float32Array.from({ length: SIZE }, (_, i) => (i % 2 ? packed[i >> 1]! & 15 : packed[i >> 1]! >> 4)))
    for (const icon of icons) doodles.set(icon, [...(doodles.get(icon) ?? []), print])
  })
  return doodles
}

export function writeDoodles(doodles: Array<{ icons: string[]; print: Float32Array }>): Uint8Array {
  const head = new TextEncoder().encode(`${JSON.stringify(doodles.map((d) => d.icons))}\n`)
  const bytes = new Uint8Array(head.length + (doodles.length * SIZE) / 2)
  bytes.set(head)
  doodles.forEach(({ print }, k) => {
    const top = Math.max(...print)
    print.forEach((value, i) => {
      const level = Math.round((value / top) * 15)
      bytes[head.length + (k * SIZE) / 2 + (i >> 1)]! |= i % 2 ? level : level << 4
    })
  })
  return bytes
}
