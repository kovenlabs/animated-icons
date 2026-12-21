// Turns icons into plain polylines (their stroke centrelines, as you'd draw them with a pen) for the
// site's draw-to-search. Reads the rendered markup, so rounded corners, rotated groups, posed parts,
// masks and clips all count the way you see them; parts that only exist in motion are left out.
import { JSDOM } from "jsdom"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"

/** Longest straight step when a curve is flattened, and when a masked line is cut, in grid units. */
const STEP = 1
const IDENTITY = [1, 0, 0, 1, 0, 0]

const multiply = ([a, b, c, d, e, f], [g, h, i, j, k, l]) => [
  a * g + c * h,
  b * g + d * h,
  a * i + c * j,
  b * i + d * j,
  a * k + c * l + e,
  b * k + d * l + f,
]
const apply = ([a, b, c, d, e, f], [x, y]) => [a * x + c * y + e, b * x + d * y + f]
const about = (matrix, x, y) => multiply(multiply([1, 0, 0, 1, x, y], matrix), [1, 0, 0, 1, -x, -y])
const numbers = (text) => (text?.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi) ?? []).map(Number)

/** The matrix of an SVG `transform` attribute or a CSS `transform` made of the functions icons use. */
function parseTransform(text) {
  let matrix = IDENTITY
  for (const [, name, args] of (text ?? "").matchAll(/(\w+)\(([^)]*)\)/g)) {
    const [a = 0, b, c = 0] = numbers(args)
    const turn = (a * Math.PI) / 180
    const next = {
      translate: () => [1, 0, 0, 1, a, b ?? 0],
      translateX: () => [1, 0, 0, 1, a, 0],
      translateY: () => [1, 0, 0, 1, 0, a],
      scale: () => [a, 0, 0, b ?? a, 0, 0],
      scaleX: () => [a, 0, 0, 1, 0, 0],
      scaleY: () => [1, 0, 0, a, 0, 0],
      skewX: () => [1, 0, Math.tan(turn), 1, 0, 0],
      rotate: () => about([Math.cos(turn), Math.sin(turn), -Math.sin(turn), Math.cos(turn), 0, 0], b ?? 0, c),
    }[name]
    if (!next) throw new Error(`sketches: unsupported transform "${name}"`)
    matrix = multiply(matrix, next())
  }
  return matrix
}

const bezier = (points) => {
  const length = points.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0)
  const steps = Math.max(2, Math.ceil(length / STEP))
  return Array.from({ length: steps }, (_, i) => {
    const t = (i + 1) / steps
    let level = points
    while (level.length > 1) level = level.slice(1).map((p, k) => p.map((v, axis) => level[k][axis] * (1 - t) + v * t))
    return level[0]
  })
}

/** An SVG elliptical arc, flattened (the endpoint → centre conversion of the SVG spec, F.6.5). */
function arc([x1, y1], rx, ry, tilt, large, sweep, [x2, y2]) {
  if (!rx || !ry) return [[x2, y2]]
  const [cos, sin] = [Math.cos((tilt * Math.PI) / 180), Math.sin((tilt * Math.PI) / 180)]
  const [dx, dy] = [(x1 - x2) / 2, (y1 - y2) / 2]
  const [px, py] = [cos * dx + sin * dy, cos * dy - sin * dx]
  const grow = Math.max(1, Math.sqrt((px / rx) ** 2 + (py / ry) ** 2))
  ;[rx, ry] = [Math.abs(rx) * grow, Math.abs(ry) * grow]
  const under = (rx * py) ** 2 + (ry * px) ** 2
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, ((rx * ry) ** 2 - under) / under))
  const [cx, cy] = [(k * rx * py) / ry, (-k * ry * px) / rx]
  const from = Math.atan2((py - cy) / ry, (px - cx) / rx)
  let by = Math.atan2((-py - cy) / ry, (-px - cx) / rx) - from
  if (sweep && by < 0) by += 2 * Math.PI
  if (!sweep && by > 0) by -= 2 * Math.PI
  const steps = Math.max(2, Math.ceil((Math.abs(by) * Math.max(rx, ry)) / STEP))
  return Array.from({ length: steps }, (_, i) => {
    const angle = from + (by * (i + 1)) / steps
    const [x, y] = [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)]
    return [cos * x - sin * y + (x1 + x2) / 2, sin * x + cos * y + (y1 + y2) / 2]
  })
}

const ARITY = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }

function flattenPath(d) {
  const lines = []
  let pen = [0, 0]
  let start = pen
  let control = null // the last curve's control point, for S and T
  for (const [, letter, args] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    let command = letter.toUpperCase()
    const relative = letter !== command
    const values = numbers(args)
    const arity = ARITY[command]
    for (let i = 0; i < Math.max(1, arity ? values.length / arity : 1); i++) {
      const v = values.slice(i * arity, (i + 1) * arity)
      const at = (k) => (relative ? [pen[0] + v[k], pen[1] + v[k + 1]] : [v[k], v[k + 1]])
      const mirrored = control ? [2 * pen[0] - control[0], 2 * pen[1] - control[1]] : pen
      const line = lines.at(-1)
      let next = []
      let handle = null
      if (command === "M") {
        pen = start = at(0)
        lines.push([pen])
        command = "L" // extra pairs after M are lines
        continue
      }
      if (command === "Z") next = [start]
      else if (command === "L") next = [at(0)]
      else if (command === "H") next = [[relative ? pen[0] + v[0] : v[0], pen[1]]]
      else if (command === "V") next = [[pen[0], relative ? pen[1] + v[0] : v[0]]]
      else if (command === "A") next = arc(pen, v[0], v[1], v[2], v[3], v[4], at(5))
      else if (command === "Q") next = bezier([pen, (handle = at(0)), at(2)])
      else if (command === "T") next = bezier([pen, (handle = mirrored), at(0)])
      else if (command === "C") next = bezier([pen, at(0), (handle = at(2)), at(4)])
      else if (command === "S") next = bezier([pen, mirrored, (handle = at(0)), at(2)])
      if (line.closed) lines.push([pen, ...next]) // drawing on after Z starts a new stroke there
      else line.push(...next)
      if (command === "Z") lines.at(-1).closed = true
      pen = next.at(-1)
      control = handle
    }
  }
  return lines.filter((line) => line.length > 1).map((line) => [...line])
}

function shapeLines(element) {
  const n = (name) => Number(element.getAttribute(name) ?? 0)
  const pairs = () => numbers(element.getAttribute("points")).reduce((all, v, i) => (i % 2 ? all.at(-1).push(v) : all.push([v]), all), [])
  switch (element.tagName) {
    case "path":
      return flattenPath(element.getAttribute("d") ?? "")
    case "rect":
      return flattenPath(`M${n("x")} ${n("y")}h${n("width")}v${n("height")}h${-n("width")}Z`)
    case "circle":
    case "ellipse": {
      const [rx, ry] = element.tagName === "circle" ? [n("r"), n("r")] : [n("rx"), n("ry")]
      return flattenPath(`M${n("cx") - rx} ${n("cy")}a${rx} ${ry} 0 1 1 ${2 * rx} 0a${rx} ${ry} 0 1 1 ${-2 * rx} 0`)
    }
    case "line":
      return [[[n("x1"), n("y1")], [n("x2"), n("y2")]]]
    case "polyline":
      return [pairs()]
    case "polygon":
      return [[...pairs(), pairs()[0]]]
    default:
      return []
  }
}

function inside([x, y], polygon) {
  let odd = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [[x1, y1], [x2, y2]] = [polygon[i], polygon[j]]
    if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) odd = !odd
  }
  return odd
}

function distance([x, y], line) {
  let best = Infinity
  for (let i = 1; i < line.length; i++) {
    const [[x1, y1], [x2, y2]] = [line[i - 1], line[i]]
    const [dx, dy] = [x2 - x1, y2 - y1]
    const t = Math.min(1, Math.max(0, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1)))
    best = Math.min(best, Math.hypot(x - x1 - t * dx, y - y1 - t * dy))
  }
  return best
}

/** Cuts each line down to the parts `visible` keeps. */
function cut(lines, visible) {
  return lines.flatMap((line) => {
    const pieces = [[]]
    const visit = (p) => (visible(p) ? pieces.at(-1).push(p) : pieces.at(-1).length && pieces.push([]))
    visit(line[0])
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      const steps = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (STEP / 2)))
      for (let k = 1; k <= steps; k++) visit([a[0] + ((b[0] - a[0]) * k) / steps, a[1] + ((b[1] - a[1]) * k) / steps])
    }
    return pieces.filter((piece) => piece.length > 1)
  })
}

/** Every drawn line under `element`, in the coordinates of its parent, with the paint it's drawn in. */
function collect(element, inherited, svg) {
  const attribute = (name) => element.getAttribute(name) ?? inherited[name]
  const paint = { stroke: attribute("stroke"), fill: attribute("fill"), "stroke-width": attribute("stroke-width") }
  if (element.style.opacity === "0" || element.getAttribute("opacity") === "0") return []
  if (["mask", "clipPath", "defs", "title", "style"].includes(element.tagName)) return []

  const own = shapeLines(element).map((points) => ({ points, ...paint }))
  let lines = [...own, ...[...element.children].flatMap((child) => collect(child, paint, svg))]
  lines = lines.filter((line) => line.points.length > 1)

  const reference = (name) => {
    const id = (element.getAttribute(name) ?? element.style.getPropertyValue(name))?.match(/#([^)"']+)/)?.[1]
    return id && [...svg.querySelectorAll("mask, clipPath")].find((node) => node.id === id)
  }
  const clip = reference("clip-path")
  if (clip) {
    const shapes = [...clip.children].flatMap((child) => collect(child, {}, svg))
    lines = lines.flatMap((line) =>
      cut([line.points], (p) => shapes.some((shape) => inside(p, shape.points))).map((points) => ({ ...line, points })),
    )
  }
  const mask = reference("mask")
  if (mask) {
    // painted in order: the last shape over a point decides whether it shows
    const layers = [...mask.children].flatMap((child) => collect(child, {}, svg))
    const isDark = (color) => /^(#000|#000000|black)$/.test(color ?? "")
    const shows = (p) =>
      layers.reduce((lit, layer) => {
        const filled = layer.fill !== "none" && inside(p, layer.points)
        const stroked = layer.stroke && layer.stroke !== "none" && distance(p, layer.points) <= Number(layer["stroke-width"] ?? 2) / 2
        if (stroked) return !isDark(layer.stroke)
        return filled ? !isDark(layer.fill) : lit
      }, false)
    lines = lines.flatMap((line) => cut([line.points], shows).map((points) => ({ ...line, points })))
  }

  let matrix = parseTransform(element.getAttribute("transform"))
  if (element.style.transform) {
    // CSS transforms pivot on the part's own box (transform-box: fill-box)
    const points = lines.flatMap((line) => line.points)
    const [px = 50, py = 50] = numbers(element.style.transformOrigin)
    const at = (axis, percent) => {
      const values = points.map((p) => p[axis])
      const low = Math.min(...values)
      return low + ((Math.max(...values) - low) * percent) / 100
    }
    if (points.length) matrix = multiply(matrix, about(parseTransform(element.style.transform), at(0, px), at(1, py)))
  }
  if (matrix === IDENTITY) return lines
  return lines.map((line) => ({ ...line, points: line.points.map((p) => apply(matrix, p)) }))
}

/** Drops the points a pen stroke doesn't need: those within `tolerance` of the line around them. */
function simplify(points, tolerance = 0.12) {
  if (points.length < 3) return points
  let [worst, at] = [0, 0]
  const closed = Math.hypot(points[0][0] - points.at(-1)[0], points[0][1] - points.at(-1)[1]) < 1e-6
  for (let i = 1; i < points.length - 1; i++) {
    const d = closed
      ? Math.hypot(points[i][0] - points[0][0], points[i][1] - points[0][1])
      : distance(points[i], [points[0], points.at(-1)])
    if (d > worst) [worst, at] = [d, i]
  }
  if (worst <= tolerance) return [points[0], points.at(-1)]
  return [...simplify(points.slice(0, at + 1), tolerance), ...simplify(points.slice(at), tolerance).slice(1)]
}

const { document } = new JSDOM().window

/** An icon's strokes at rest, each a flat `[x, y, x, y, …]` in tenths of a grid unit. */
export function sketchOf(Icon) {
  document.body.innerHTML = renderToStaticMarkup(createElement(Icon))
  const svg = document.querySelector("svg")
  const root = { stroke: svg.getAttribute("stroke"), fill: svg.getAttribute("fill") }
  return [...svg.children]
    .flatMap((child) => collect(child, root, svg))
    .filter((line) => line.stroke !== "none" || line.fill !== "none")
    .map((line) => simplify(line.points).flatMap(([x, y]) => [Math.round(x * 10), Math.round(y * 10)]))
}
