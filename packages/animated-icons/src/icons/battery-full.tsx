"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "battery-full": "fill" | "wave" | "roll"
  }
}

/** Three charge cells, 2 apart and 2 clear of the shell. */
const CELLS = [5, 9, 13]

/** 2 colors: shell + terminal (primary), charge cells (accent). */
export const BatteryFull = createAnimatedIcon({
  name: "battery-full",
  family: "battery",
  category: "devices",
  keywords: ["charged", "fully charged", "power", "energy", "100 percent", "battery level", "complete"],
  slots: { primary: "shell + terminal", accent: "charge" },
  defaultVariant: "fill",
  variants: {
    // it empties and the cells slam in one by one from the left, each shoving the battery along; the last
    // one makes it puff up with pride
    fill: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...CELLS.map((_, i) => {
            const start = 0.12 + i * 0.17
            return animate(
              `[data-part=cell]:nth-of-type(${i + 1})`,
              { scaleY: [1, 0, 0, 1.25, 1, 1], opacity: [1, 0, 0, 1, 1, 1] },
              { duration: seconds, times: [0, 0.1, start, start + 0.13, start + 0.24, 1], ease: "easeOut" },
            )
          }),
          animate(
            "[data-part=battery]",
            { x: [0, 0, 0.8, 0, 0.8, 0, 0, 0], scale: [1, 0.94, 0.96, 0.96, 0.98, 0.98, 1.08, 1] },
            { duration: seconds, times: [0, 0.12, 0.25, 0.32, 0.42, 0.48, 0.66, 0.9], ease: "easeInOut" },
          ),
        ]),
    },
    // energy to spare: the battery rocks, and a wave sloshes through its cells and back, stretching each as it passes
    wave: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...CELLS.map((_, i) => {
            const there = i * 0.09
            const back = 0.5 + (CELLS.length - 1 - i) * 0.09
            return animate(
              `[data-part=cell]:nth-of-type(${i + 1})`,
              { scaleY: [1, 1, 0.3, 1.33, 1, 1, 0.3, 1.33, 1, 1] },
              {
                duration: seconds,
                times: [0, there, there + 0.1, there + 0.21, there + 0.31, back, back + 0.1, back + 0.21, back + 0.31, 1],
                ease: "easeInOut",
              },
            )
          }),
          // the battery is tipped one way and then the other as the charge sloshes across it
          animate(
            "[data-part=battery]",
            { rotate: [0, -5, 9, 9, -7, 0], scale: [1, 0.96, 0.96, 0.96, 0.96, 1] },
            { duration: seconds, times: [0, 0.12, 0.38, 0.5, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // it hops and barrel-rolls a full turn about its long axis, landing with a bounce
    roll: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=turn]",
            { scaleY: [1, 1, 0, -1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.26, 0.38, 0.5, 0.62, 1], ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "linear"] },
          ),
          animate(
            "[data-part=battery]",
            { y: [0, 0, -4, 0, 0, 0], scale: [1, 0.94, 1.06, 1, 0.94, 1] },
            { duration: seconds, times: [0, 0.14, 0.38, 0.64, 0.76, 1], ease: ["easeOut", "easeOut", "easeIn", "easeOut", ease.overshoot] },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="battery" style={pivot("50% 50%")}>
      <g data-part="turn" style={pivot("50% 50%")}>
        {/* the shell of `battery-charging`, closed */}
        <path d="M2 6h16v12H2Z" />
        <rect x="19" y="10" width="2" height="4" fill={slot.primary} stroke="none" />
        <g fill={slot.accent} stroke="none">
          {CELLS.map((x) => (
            <rect key={x} data-part="cell" x={x} y="9" width="2" height="6" style={pivot("50% 50%")} />
          ))}
        </g>
      </g>
    </g>
  ),
})
