"use client"

import { createAnimatedIcon } from "../lib/create-icon"

declare module "../lib/types" {
  interface IconVariants {
    "grip-horizontal": "drag" | "wave" | "spread"
  }
}

/** Two rows of three 2×2 dots: 2px clear between the rows once stroked, 3px between columns. */
const COLUMNS = [
  { part: "col-a", x: 4 },
  { part: "col-b", x: 11 },
  { part: "col-c", x: 18 },
] as const
const ROWS = [
  { part: "row-t", y: 8 },
  { part: "row-b", y: 14 },
] as const

/** 1 color. */
export const GripHorizontal = createAnimatedIcon({
  name: "grip-horizontal",
  family: "grip",
  category: "layout",
  keywords: ["drag", "handle", "reorder", "move", "grab", "resize", "dots"],
  slots: { primary: "dots" },
  defaultVariant: "drag",
  variants: {
    // picked up and dragged left a step, right a step, then dropped back in place
    drag: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=grip]",
          { x: [0, -3, 3, 0] },
          { duration: seconds, times: [0, 0.3, 0.7, 1], ease: "easeInOut" },
        ),
    },
    // each column dips in turn, left to right
    wave: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all(
          COLUMNS.map(({ part }, i) =>
            animate(
              `[data-part=${part}]`,
              { y: [0, 2.5, 0] },
              { duration: seconds * 0.5, delay: seconds * 0.25 * i, ease: "easeInOut" },
            ),
          ),
        ),
    },
    // the rows part like a grip being squeezed open, then close back
    spread: {
      duration: 650,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=row-t]",
            { y: [0, -2, 0.5, 0] },
            { duration: seconds, times: [0, 0.4, 0.75, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=row-b]",
            { y: [0, 2, -0.5, 0] },
            { duration: seconds, times: [0, 0.4, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="grip">
      {ROWS.map((row) => (
        <g key={row.part} data-part={row.part}>
          {COLUMNS.map((column) => (
            <g key={column.part} data-part={column.part}>
              <rect x={column.x} y={row.y} width="2" height="2" />
            </g>
          ))}
        </g>
      ))}
    </g>
  ),
})
