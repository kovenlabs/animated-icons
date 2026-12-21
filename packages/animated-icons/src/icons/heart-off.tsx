"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"
import { SLASH } from "../lib/parts"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "heart-off": "unlike" | "slice" | "smother"
  }
}

/** The faceted heart of the heart family. */
const HEART = "M12 20.5 3 11.5v-4L6.5 4h2L12 7.5 15.5 4h2L21 7.5v4Z"

/** Each piece shows the heart on its side of the slash, overlapping a hair so no seam shows while they are whole. */
const PIECES = [
  { part: "piece-upper", window: "M-.1 0H24v24.1z" },
  { part: "piece-lower", window: "M0-.1V24h24.1z" },
] as const

/**
 * The `heart`, cut 2px clear of the slash: a 6px band along the slash masks it out. The band is a `slash`
 * part too, so it draws on and swells with the slash, and the heart only ever moves behind it.
 */
function Drawing() {
  const id = `heart-off-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
        <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
        <path data-part="slash" d={SLASH} stroke="#000" strokeWidth={6} style={pivot("50% 50%")} />
      </mask>
      <g mask={`url(#${id})`}>
        <g data-part="heart" style={pivot("50% 50%")}>
          {PIECES.map(({ part, window }) => (
            <g key={part} data-part={part}>
              <clipPath id={`${id}-${part}`}>
                <path d={window} />
              </clipPath>
              <g clipPath={`url(#${id}-${part})`}>
                <path d={HEART} />
              </g>
            </g>
          ))}
        </g>
      </g>
      <path data-part="slash" d={SLASH} stroke={slot.accent} style={pivot("50% 50%")} />
    </>,
  )
}

/** 2 colors: heart (primary), slash (accent). */
export const HeartOff = createAnimatedIcon({
  name: "heart-off",
  family: "heart",
  category: "actions",
  keywords: ["unlike", "remove favorite", "unfavorite", "dislike", "no love", "remove from wishlist"],
  slots: { primary: "heart", accent: "slash" },
  defaultVariant: "unlike",
  variants: {
    // the slash lifts and the heart gives one last big beat; the slash strikes across again and it sinks, deflated
    unlike: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slash]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.38, 0.42, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=slash]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.16, 0.62, 1], ease: ["linear", "linear", ease.inOut, "linear"] },
          ),
          animate(
            "[data-part=heart]",
            { scale: [1, 1.14, 1, 0.8, 1.04, 1] },
            { duration: seconds, times: [0, 0.24, 0.4, 0.62, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the heart is cut clean through: its two pieces slip along the slash in opposite directions, then slide home
    slice: {
      duration: 1000,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.3, 0.5, 0.8, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=piece-upper]", { x: [0, -2, -2, 0.4, 0], y: [0, -3, -3, 0.4, 0] }, timing),
          animate("[data-part=piece-lower]", { x: [0, 2, 2, -0.4, 0], y: [0, 3, 3, -0.4, 0] }, timing),
          animate("[data-part=slash]", { scale: [1, 1.08, 1.08, 0.97, 1] }, timing),
        ])
      },
    },
    // the heart tries to beat, twice, and shoves the slash askew each time; the slash clamps back down
    smother: {
      duration: 1100,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.16, 0.36, 0.52, 0.76, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=heart]", { scale: [1, 1.13, 0.88, 1.1, 0.92, 1] }, timing),
          animate("[data-part=slash]", { rotate: [0, 11, -4, -9, 3, 0] }, timing),
        ])
      },
    },
  },
  render: () => <Drawing />,
})
