"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    island: "sway" | "sunset" | "surface"
  }
}

/** Four fronds fan out from the crown at (9, 8). */
const FRONDS = [
  { part: "frond-lt", d: "M9 8 7 4 4 5", origin: "100% 100%" },
  { part: "frond-rt", d: "M9 8l3-4 3 1", origin: "0% 100%" },
  { part: "frond-ll", d: "M9 8H5l-2 3", origin: "100% 0%" },
  { part: "frond-rl", d: "M9 8h4l2 3", origin: "0% 0%" },
] as const

const ALL_FRONDS = FRONDS.map(({ part }) => `[data-part=${part}]`).join(", ")

/** 2 colors: island and palm (primary), sun and sea (accent). */
export const Island = createAnimatedIcon({
  name: "island",
  category: "nature",
  keywords: ["beach", "tropical", "palm tree", "vacation", "desert island", "holiday", "paradise", "travel"],
  slots: { primary: "island + palm", accent: "sun + sea" },
  defaultVariant: "sway",
  variants: {
    // the sea laps at the shore, crests rolling into troughs, while the palm leans in the breeze with its
    // fronds fluttering
    sway: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=sea]", { scaleY: [1, -1, 1, -1, 1] }, { duration: seconds, ease: "easeInOut" }),
          animate("[data-part=palm]", { skewX: [0, -10, 7, -4, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate(
            ALL_FRONDS,
            { rotate: [0, 13, -10, 6, 0] },
            { duration: seconds * 0.8, delay: stagger(seconds * 0.06), ease: "easeInOut" },
          ),
          animate("[data-part=sun]", { scale: [1, 1.12, 1, 1.12, 1] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // a day goes by: the sun sinks towards the shore and out, then a new one drops into place from above
    // while the palm nods
    sunset: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=sun]",
            { y: [0, 5.5, -10, -10, 0], opacity: [1, 0, 0, 1, 1], scale: [1, 1.25, 1, 1, 1] },
            { duration: seconds, times: [0, 0.45, 0.451, 0.5, 1], ease: ["easeIn", snap, "linear", ease.out] },
          ),
          animate(
            "[data-part=sea]",
            { scaleY: [1, 0.3, -0.6, 1] },
            { duration: seconds, times: [0, 0.35, 0.65, 1], ease: "easeInOut" },
          ),
          animate(
            ALL_FRONDS,
            { scaleY: [1, 0.75, 0.75, 1.1, 1] },
            { duration: seconds, times: [0, 0.4, 0.55, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the island sinks beneath the frame, palm and all, and rises out of the sea again, its fronds
    // springing open as it stops
    surface: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=land]",
            { scaleY: [1, 1.06, 0, 0, 1.08, 1], scaleX: [1, 0.98, 1.06, 1.06, 0.98, 1], opacity: [1, 1, 0, 0, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.1, 0.32, 0.4, 0.74, 0.9],
              ease: ["easeOut", "easeIn", "linear", ease.out, "easeInOut"],
            },
          ),
          animate(
            ALL_FRONDS,
            { rotate: [0, 0, -18, 10, 0] },
            { duration: seconds, times: [0, 0.4, 0.66, 0.84, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=sea]",
            { scaleY: [1, -1.2, 1.2, -1, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="land" style={pivot("50% 100%")}>
        <g data-part="palm" style={pivot("50% 100%")}>
          <path d="M8 14l1-4V8" />
          {FRONDS.map(({ part, d, origin }) => (
            <path key={part} data-part={part} d={d} style={pivot(origin)} />
          ))}
        </g>
        <path d="M3 17l3-3h12l3 3z" />
      </g>
      {/* the sun is round: a true circle */}
      <circle data-part="sun" cx="19" cy="6" r="2.5" fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
      <path data-part="sea" d="M2 20l3 2h2l3-2h4l3 2h2l3-2" stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
