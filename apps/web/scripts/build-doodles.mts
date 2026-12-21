// Builds public/doodles.bin: how people draw the things our icons show, for the catalog's draw-to-search.
// For each subject it takes a few hundred drawings from Google's Quick, Draw! dataset (CC BY 4.0,
// https://github.com/googlecreativelab/quickdraw-dataset) and keeps only a handful of averaged
// fingerprints: no drawing is stored or shipped. The result is committed.
//
// Run `pnpm --filter web doodles` after adding an icon for one of the dataset's subjects (add it to
// SUBJECTS), or after changing the fingerprint in lib/draw-search.ts.
import { readFileSync, writeFileSync } from "node:fs"

import { fingerprint, likeness, unit, writeDoodles, type Stroke } from "../lib/draw-search.ts"

/** Quick, Draw! subject → the icons someone drawing it may be after. */
export const SUBJECTS: Record<string, string[]> = {
  airplane: ["plane"],
  "alarm clock": ["alarm-clock"],
  ambulance: ["ambulance"],
  anvil: ["anvil"],
  apple: ["apple"],
  axe: ["axe"],
  backpack: ["backpack"],
  banana: ["banana"],
  bandage: ["bandage"],
  baseball: ["baseball"],
  basket: ["shopping-basket"],
  basketball: ["basketball"],
  bathtub: ["bath"],
  bed: ["bed"],
  bee: ["bee"],
  bicycle: ["bike"],
  binoculars: ["binoculars"],
  bird: ["bird"],
  "birthday cake": ["cake"],
  book: ["book-open", "book-marked"],
  brain: ["brain"],
  bus: ["bus"],
  bush: ["shrub"],
  butterfly: ["butterfly"],
  cactus: ["cactus"],
  cake: ["cake"],
  calculator: ["calculator"],
  calendar: ["calendar"],
  camera: ["camera"],
  campfire: ["flame-kindling"],
  candle: ["candle"],
  car: ["car"],
  carrot: ["carrot"],
  castle: ["castle"],
  cat: ["cat"],
  "cell phone": ["smartphone"],
  chair: ["armchair"],
  church: ["church"],
  clock: ["clock"],
  cloud: ["cloud"],
  "coffee cup": ["coffee"],
  compass: ["compass"],
  computer: ["monitor"],
  cookie: ["cookie"],
  couch: ["sofa"],
  crab: ["crab"],
  crown: ["crown"],
  "cruise ship": ["ship"],
  diamond: ["gem"],
  dog: ["dog"],
  donut: ["donut"],
  door: ["door-open"],
  drill: ["drill"],
  drums: ["drum"],
  duck: ["duck"],
  dumbbell: ["dumbbell"],
  ear: ["ear"],
  elephant: ["elephant"],
  envelope: ["mail"],
  eraser: ["eraser"],
  eye: ["eye"],
  eyeglasses: ["glasses"],
  face: ["smile"],
  fan: ["fan"],
  feather: ["feather"],
  fence: ["fence"],
  finger: ["pointer"],
  fish: ["fish"],
  flashlight: ["flashlight"],
  "floor lamp": ["lamp-floor"],
  flower: ["flower"],
  "flying saucer": ["ufo"],
  foot: ["footprints"],
  fork: ["utensils"],
  frog: ["frog"],
  "golf club": ["golf"],
  grapes: ["grape"],
  guitar: ["guitar"],
  hamburger: ["hamburger"],
  hammer: ["hammer"],
  hand: ["hand"],
  headphones: ["headphones"],
  helicopter: ["helicopter"],
  helmet: ["hard-hat"],
  hospital: ["hospital"],
  "hot air balloon": ["hot-air-balloon"],
  "hot dog": ["hotdog"],
  hourglass: ["hourglass"],
  house: ["home"],
  "house plant": ["potted-plant"],
  "ice cream": ["ice-cream-cone"],
  key: ["key", "key-round"],
  keyboard: ["keyboard"],
  laptop: ["laptop"],
  leaf: ["leaf"],
  "light bulb": ["lightbulb"],
  lightning: ["zap"],
  lollipop: ["lollipop"],
  mailbox: ["mailbox"],
  map: ["map"],
  marker: ["highlighter"],
  megaphone: ["megaphone"],
  microphone: ["mic", "mic-vocal"],
  microwave: ["microwave"],
  moon: ["moon"],
  motorbike: ["motorbike"],
  mountain: ["mountain", "mountain-snow"],
  mouse: ["rat"],
  mug: ["coffee"],
  mushroom: ["mushroom"],
  ocean: ["waves"],
  octopus: ["octopus"],
  owl: ["owl"],
  "paint can": ["paint-bucket"],
  paintbrush: ["paintbrush"],
  "palm tree": ["tree-palm"],
  panda: ["panda"],
  "paper clip": ["paperclip"],
  pencil: ["pencil"],
  penguin: ["penguin"],
  piano: ["piano"],
  "picture frame": ["image"],
  pig: ["piggy-bank"],
  pineapple: ["pineapple"],
  pizza: ["pizza"],
  "power outlet": ["plug"],
  purse: ["handbag"],
  rabbit: ["rabbit"],
  radio: ["radio-receiver"],
  rain: ["cloud-rain"],
  rainbow: ["rainbow"],
  sailboat: ["sailboat"],
  sandwich: ["sandwich"],
  "school bus": ["bus"],
  scissors: ["scissors"],
  "sea turtle": ["turtle"],
  shovel: ["shovel"],
  skateboard: ["skateboard"],
  skull: ["skull"],
  skyscraper: ["building"],
  "smiley face": ["smile"],
  snail: ["snail"],
  snake: ["worm"],
  snowflake: ["snowflake"],
  "soccer ball": ["soccer-ball"],
  spider: ["spider"],
  spoon: ["utensils"],
  spreadsheet: ["table"],
  squirrel: ["squirrel"],
  star: ["star"],
  stereo: ["boom-box"],
  stethoscope: ["stethoscope"],
  "stop sign": ["octagon-alert"],
  strawberry: ["strawberry"],
  submarine: ["submarine"],
  suitcase: ["briefcase", "luggage"],
  sun: ["sun"],
  sword: ["swords"],
  syringe: ["syringe"],
  teapot: ["teapot"],
  telephone: ["phone"],
  television: ["tv"],
  tent: ["tent"],
  toilet: ["toilet"],
  tooth: ["tooth"],
  tornado: ["tornado"],
  tractor: ["tractor"],
  train: ["train"],
  tree: ["tree"],
  truck: ["truck"],
  "t-shirt": ["shirt"],
  umbrella: ["umbrella"],
  van: ["caravan"],
  "washing machine": ["washing-machine"],
  watermelon: ["watermelon"],
  whale: ["whale"],
  "wine glass": ["wine"],
  wristwatch: ["watch"],
}

const SOURCE = "https://storage.googleapis.com/quickdraw_dataset/full/simplified"
/** Bytes read per subject, from 1 MB in: 500–1500 drawings, enough for a stable average. */
const RANGE = "bytes=1000000-1500000"
/** Averages kept per subject: people have a few typical ways to draw most things. */
const WAYS = 4

async function drawings(subject: string): Promise<Stroke[][]> {
  const response = await fetch(`${SOURCE}/${encodeURIComponent(subject)}.ndjson`, { headers: { Range: RANGE } })
  if (!response.ok) throw new Error(`${subject}: ${response.status}`)
  return (await response.text())
    .split("\n")
    .slice(1, -1) // the range cuts through the first and last line
    .map((line) => JSON.parse(line) as { recognized: boolean; drawing: number[][][] })
    .filter((row) => row.recognized)
    .map((row) => row.drawing.map(([xs, ys]) => xs!.map((x, i) => [x, ys![i]!] as const)))
}

/** The typical fingerprints of a pile of drawings: spherical k-means, started evenly through the pile. */
export function typical(prints: Float32Array[], count: number): Float32Array[] {
  let centres = Array.from({ length: count }, (_, k) => prints[Math.floor((k * prints.length) / count)]!)
  for (let round = 0; round < 15; round++) {
    const sums = centres.map((centre) => new Float32Array(centre.length))
    for (const print of prints) {
      const near = centres.map((centre) => likeness(print, centre))
      const sum = sums[near.indexOf(Math.max(...near))]!
      print.forEach((value, i) => (sum[i]! += value))
    }
    centres = sums.map((sum, k) => (sum.some(Boolean) ? unit(sum) : centres[k]!))
  }
  return centres
}

if (process.argv[1] === import.meta.filename) {
  const known = JSON.parse(readFileSync(new URL("../public/sketches.json", import.meta.url), "utf8")) as object
  const unknown = Object.values(SUBJECTS).flat().filter((name) => !(name in known))
  if (unknown.length) throw new Error(`SUBJECTS names icons that don't exist: ${unknown.join(", ")}`)

  const doodles: Array<{ icons: string[]; print: Float32Array }> = []
  const subjects = Object.entries(SUBJECTS)
  for (let i = 0; i < subjects.length; i += 12) {
    const batch = await Promise.all(
      subjects.slice(i, i + 12).map(async ([subject, icons]) => {
        const prints = (await drawings(subject)).map(fingerprint)
        return typical(prints, WAYS).map((print) => ({ icons, print }))
      }),
    )
    doodles.push(...batch.flat())
  }
  const bytes = writeDoodles(doodles)
  writeFileSync(new URL("../public/doodles.bin", import.meta.url), bytes)
  console.log(`${subjects.length} subjects, ${doodles.length} fingerprints, ${Math.round(bytes.length / 1024)} KB`)
}
