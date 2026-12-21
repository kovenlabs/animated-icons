import type { ReactNode } from "react"

import { sketchOf } from "../scripts/sketches.mjs"
import { createAnimatedIcon } from "../src/lib/create-icon"
import { flash, pivot } from "../src/lib/motion"

const sketch = (drawing: ReactNode) =>
  sketchOf(
    createAnimatedIcon({
      name: "stub",
      category: "status",
      slots: { primary: "body" },
      defaultVariant: "a",
      variants: { a: { duration: 1, run: () => {} } },
      render: () => drawing,
    }),
  )
const box = (lines: number[][]) => {
  const [xs, ys] = [0, 1].map((axis) => lines.flat().filter((_, i) => i % 2 === axis)) as [number[], number[]]
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
}

it("writes strokes as points in tenths of a grid unit", () => {
  expect(sketch(<path d="M2 4h10M5 8l3 3" />)).toEqual([[20, 40, 120, 40], [50, 80, 80, 110]])
})

it("flattens round shapes and closes boxes", () => {
  expect(box(sketch(<circle cx={12} cy={12} r={5} />))).toEqual([70, 70, 170, 170])
  const [square] = sketch(<rect x={3} y={3} width={18} height={18} />)
  expect(square!.slice(0, 2)).toEqual(square!.slice(-2))
})

it("leaves out what you don't see at rest", () => {
  expect(
    sketch(
      <>
        <path d="M2 2h4" style={flash()} />
        <path d="M2 2h9" stroke="none" />
        <path d="M2 6h4" />
      </>,
    ),
  ).toEqual([[20, 60, 60, 60]])
})

it("follows rotated groups and posed parts", () => {
  expect(sketch(<g transform="rotate(90 12 12)"><path d="M12 2v4" /></g>)).toEqual([[220, 120, 180, 120]])
  const posed = <path d="M4 4h8v8" style={{ ...pivot("50% 50%"), transform: "scale(0.5)" }} />
  expect(box(sketch(posed))).toEqual([60, 60, 100, 100])
})

it("cuts lines where a mask hides them", () => {
  const lines = sketch(
    <>
      <mask id="gap" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="#fff" stroke="none" />
        <path d="M12 0v24" stroke="#000" strokeWidth={6} />
      </mask>
      <g mask="url(#gap)">
        <path d="M2 12h20" />
      </g>
    </>,
  )
  expect(lines).toHaveLength(2)
  expect(lines[0]!.at(-2)).toBeLessThanOrEqual(90)
  expect(lines[1]![0]).toBeGreaterThanOrEqual(150)
})
