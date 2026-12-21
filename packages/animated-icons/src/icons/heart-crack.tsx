"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "heart-crack": "break" | "mend" | "fall"
  }
}

/** The faceted heart of the heart family. */
const HEART = "M12 20.5 3 11.5v-4L6.5 4h2L12 7.5 15.5 4h2L21 7.5v4Z"

/** A jagged crack running down from the notch, stopping short of the point. */
const CRACK = "M12 7.5 10 12l4-1-2 4.5"

/** Each half shows its side of the heart, overlapping a hair in the middle so no seam shows while they are whole. */
const HALVES = [
  { part: "half-left", window: "M0 0h12.1v24H0z" },
  { part: "half-right", window: "M11.9 0H24v24H11.9z" },
] as const

/** Two halves of the same heart, hinged at its point, each edged with its own copy of the crack. */
function Drawing() {
  const id = `heart-crack-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the clip ids), so it shapes its corners from context
  return useShapedDrawing(
    <g data-part="heart" style={pivot("50% 50%")}>
      {HALVES.map(({ part, window }) => (
        <g key={part} data-part={part} style={pivot("50% 100%")}>
          <clipPath id={`${id}-${part}`}>
            <path d={window} />
          </clipPath>
          <g clipPath={`url(#${id}-${part})`}>
            <path d={HEART} />
          </g>
          <path data-part="crack" d={CRACK} stroke={slot.accent} />
        </g>
      ))}
    </g>,
  )
}

/** 2 colors: heart (primary), crack (accent). */
export const HeartCrack = createAnimatedIcon({
  name: "heart-crack",
  family: "heart",
  category: "actions",
  keywords: ["broken heart", "heartbreak", "breakup", "sad", "unlike", "dislike", "divorce", "hurt"],
  slots: { primary: "heart", accent: "crack" },
  defaultVariant: "break",
  variants: {
    // the heart swells, trembles and snaps open along the crack, hinged at its point, then the halves knock shut again
    break: {
      duration: 1200,
      run: ({ animate, seconds }) => {
        const times = [0, 0.3, 0.42, 0.62, 0.8, 0.9, 1]
        return Promise.all([
          animate(
            "[data-part=heart]",
            { scale: [1, 1.07, 1.05, 1.05, 0.88, 0.88, 1], x: [0, -0.6, 0.6, -0.6, 0, 0, 0] },
            { duration: seconds, times: [0, 0.1, 0.18, 0.26, 0.42, 0.62, 0.85], ease: "easeInOut" },
          ),
          animate(
            "[data-part=half-left]",
            { rotate: [0, 0, -15, -13, 0, -3, 0] },
            { duration: seconds, times, ease: ["linear", ease.out, "easeInOut", "easeIn", "easeOut", "easeIn"] },
          ),
          animate(
            "[data-part=half-right]",
            { rotate: [0, 0, 15, 13, 0, 3, 0] },
            { duration: seconds, times, ease: ["linear", ease.out, "easeInOut", "easeIn", "easeOut", "easeIn"] },
          ),
        ])
      },
    },
    // the crack heals upward and the whole heart gives one full beat, then it splits down again with a flinch
    mend: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=crack]",
            { pathLength: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.3, 0.6, 0.78, 1], ease: ["easeInOut", "linear", "easeIn", "linear"] },
          ),
          animate(
            "[data-part=crack]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.22, 0.28, 0.6, 0.63, 1], ease: "linear" },
          ),
          animate(
            "[data-part=heart]",
            { scale: [1, 0.96, 1.15, 1, 1, 1], rotate: [0, 0, 0, 0, -9, 0] },
            { duration: seconds, times: [0, 0.28, 0.42, 0.58, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the halves topple apart and drop out of the frame one after the other; a whole heart lands and splits again
    fall: {
      clip: true,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all(
          HALVES.map(({ part }, i) => {
            const side = i === 0 ? -1 : 1
            const drop = 0.38 + i * 0.08
            return animate(
              `[data-part=${part}]`,
              {
                y: [0, 0, 25, -25, -25, 0, 0, 0],
                x: [0, side, side * 4, 0, 0, 0, 0, 0],
                rotate: [0, side * 12, side * 55, 0, 0, 0, side * 9, 0],
              },
              {
                duration: seconds,
                times: [0, 0.12 + i * 0.08, drop, drop + 0.01, 0.5, 0.72, 0.82, 1],
                ease: ["easeOut", "easeIn", snap, "linear", "easeIn", "easeOut", "easeInOut"],
              },
            )
          }),
        ),
    },
  },
  render: () => <Drawing />,
})
