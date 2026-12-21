import { readFileSync } from "node:fs"

import { describe, expect, it } from "vitest"

import { createDrawIndex, fingerprint, readDoodles, SIZE, writeDoodles, type Sketches, type Stroke } from "./draw-search"

const circle = (cx: number, cy: number, rx: number, ry = rx, steps = 24): Stroke =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const angle = (i / steps) * 2 * Math.PI
    return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)] as const
  })
const line = (...points: Array<[number, number]>): Stroke => points
const box = line([3, 3], [21, 3], [21, 21], [3, 21], [3, 3])

const flat = (strokes: Stroke[]) => strokes.map((stroke) => stroke.flatMap(([x, y]) => [x * 10, y * 10]))
const sketches: Sketches = {
  circle: flat([circle(12, 12, 10)]),
  square: flat([box]),
  "square-x": flat([box, line([9, 9], [15, 15]), line([15, 9], [9, 15])]),
  x: flat([line([6, 6], [18, 18]), line([18, 6], [6, 18])]),
  minus: flat([line([5, 12], [19, 12])]),
  "arrow-right": flat([line([4, 12], [20, 12]), line([14, 6], [20, 12], [14, 18])]),
  "arrow-left": flat([line([20, 12], [4, 12]), line([10, 6], [4, 12], [10, 18])]),
  smile: flat([circle(12, 12, 10), line([8, 14], [12, 17], [16, 14]), line([9, 8], [9, 9]), line([15, 8], [15, 9])]),
}

describe("rank", () => {
  const index = createDrawIndex(sketches)

  it("puts each icon first for its own strokes", () => {
    for (const [name, strokes] of Object.entries(sketches)) {
      const drawn = strokes.map((s) => Array.from({ length: s.length / 2 }, (_, i) => [s[2 * i]!, s[2 * i + 1]!] as const))
      expect(index.rank(drawn)[0], name).toBe(name)
    }
  })

  it("finds a wobbly, small, off-centre drawing, whatever the order and direction of its strokes", () => {
    const wobble = (stroke: Stroke): Stroke => stroke.map(([x, y], i) => [x / 3 + 2 + Math.sin(i) * 0.15, y / 3 + 9 + Math.cos(2 * i) * 0.15])
    const smile = [line([15, 8], [15, 9]), line([16, 14], [12, 17], [8, 14]), line([9, 9], [9, 8]), circle(12, 12, 10).toReversed()]
    expect(index.rank(smile.map(wobble))[0]).toBe("smile")
  })

  it("tells mirrored shapes apart", () => {
    const right = [line([3, 13], [21, 12]), line([15, 5], [21, 12], [14, 19])]
    const order = index.rank(right)
    expect(order.indexOf("arrow-right")).toBeLessThan(order.indexOf("arrow-left"))
  })

  it("ranks every icon once, and nothing for an empty sheet", () => {
    expect(index.rank([box]).toSorted()).toEqual(Object.keys(sketches).toSorted())
    expect(index.rank([])).toEqual([])
    expect(index.rank([[]])).toEqual([])
  })

  it("survives a single dot", () => {
    expect(index.rank([[[12, 12]]])).toHaveLength(Object.keys(sketches).length)
  })
})

describe("doodles", () => {
  const face = [circle(12, 13, 9, 10), line([5, 6], [4, 1], [9, 4]), line([19, 6], [20, 1], [15, 4]), line([1, 13], [8, 14]), line([23, 13], [16, 14])]

  it("finds an icon by how people draw its subject, however the icon itself looks", () => {
    const cat = flat([line([4, 20], [20, 20], [12, 4], [4, 20])]) // nothing like the doodle
    const withCat = { ...sketches, cat }
    expect(createDrawIndex(withCat).rank(face)[0]).not.toBe("cat")
    expect(createDrawIndex(withCat, new Map([["cat", [fingerprint(face)]]])).rank(face)[0]).toBe("cat")
  })

  it("round-trips through the packed file", () => {
    const print = fingerprint(face)
    const doodles = readDoodles(writeDoodles([{ icons: ["cat"], print }, { icons: ["cat", "fox"], print }]).buffer as ArrayBuffer)
    expect([...doodles].map(([name, prints]) => [name, prints.length])).toEqual([["cat", 2], ["fox", 1]])
    doodles.get("fox")![0]!.forEach((value, i) => expect(value).toBeCloseTo(print[i]!, 1))
  })

  it("ships doodles in the size this code reads, for icons that exist", () => {
    const file = readFileSync(new URL("../public/doodles.bin", import.meta.url))
    const names = JSON.parse(file.subarray(0, file.indexOf(10)).toString()) as string[][]
    expect(file.length).toBe(file.indexOf(10) + 1 + (names.length * SIZE) / 2)
    const catalog = JSON.parse(
      readFileSync(new URL("../../../packages/animated-icons/catalog.json", import.meta.url), "utf8"),
    ) as { icons: Array<{ name: string }> }
    const known = new Set(catalog.icons.map((icon) => icon.name))
    expect(names.flat().filter((name) => !known.has(name))).toEqual([])
  })
})
