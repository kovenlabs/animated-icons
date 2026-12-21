"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    butterfly: "flap" | "flit" | "fold"
  }
}

/**
 * Each side has a broad forewing over a smaller hindwing, sharing an edge at y 13. Both hinge on the body
 * line, x 12, so a wing beat is a squeeze towards that line.
 */
const LEFT = { fore: "M12 10 6 4H2v5l3 4h7z", hind: "M12 13H5l-1 4 3 4 3-1 2-4z" }
const RIGHT = { fore: "M12 10l6-6h4v5l-3 4h-7z", hind: "M12 13h7l1 4-3 4-3-1-2-4z" }

const FORE = "[data-part=fore-left], [data-part=fore-right]"
const HIND = "[data-part=hind-left], [data-part=hind-right]"

/** 2 colors: wings (primary), body and antennae (accent). */
export const Butterfly = createAnimatedIcon({
  name: "butterfly",
  category: "animals",
  keywords: ["insect", "wings", "moth", "garden", "spring", "metamorphosis", "flutter", "transformation"],
  slots: { primary: "wings", accent: "body + antennae" },
  defaultVariant: "flap",
  variants: {
    // three slow wing beats, the wings closing almost edge-on over the back with the hindwings a touch
    // late; the body is lifted by every downstroke and sinks between them
    flap: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const beats = { times: [0, 0.14, 0.32, 0.46, 0.64, 0.78, 1], ease: "easeInOut" as const }
        const wing = { scaleX: [1, 0.2, 1, 0.2, 1, 0.35, 1] }
        return Promise.all([
          animate(FORE, wing, { ...beats, duration: seconds * 0.94 }),
          animate(HIND, wing, { ...beats, duration: seconds * 0.94, delay: seconds * 0.06 }),
          animate("[data-part=butterfly]", { y: [0, 1.5, -2, 1, -2, 0.5, 0] }, { ...beats, duration: seconds }),
          animate("[data-part=antenna-left]", { rotate: [0, -12, 6, -12, 6, -6, 0] }, { ...beats, duration: seconds }),
          animate("[data-part=antenna-right]", { rotate: [0, 12, -6, 12, -6, 6, 0] }, { ...beats, duration: seconds }),
        ])
      },
    },
    // it flits off in a zigzag through the top right corner, banking at each turn, and tumbles back in from
    // the bottom left, wings beating all the way
    flit: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=butterfly]",
            {
              x: [0, 5, 2, 24, -24, -5, -7, 0],
              y: [0, -4, -9, -20, 20, 7, 2, 0],
              rotate: [0, 18, -10, 28, 28, 34, -8, 0],
            },
            {
              duration: seconds,
              times: [0, 0.14, 0.27, 0.46, 0.47, 0.68, 0.84, 1],
              ease: ["easeInOut", "easeInOut", "easeIn", "linear", "easeOut", "easeInOut", "easeInOut"],
            },
          ),
          animate(
            `${FORE}, ${HIND}`,
            { scaleX: [1, 0.25, 1, 0.25, 1, 0.25, 1, 0.25, 1, 0.25, 1, 0.4, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // settling on a flower: the wings close edge-on and stay shut a moment, quivering, then spring open
    // past flat, fore pair first
    fold: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const wing = { scaleX: [1, 0.1, 0.2, 0.1, 0.2, 0.1, 1.08, 1] }
        const times = [0, 0.26, 0.34, 0.41, 0.48, 0.55, 0.82, 1]
        const eases = ["easeInOut", "linear", "linear", "linear", "linear", ease.out, "easeInOut"] as const
        return Promise.all([
          animate(FORE, wing, { duration: seconds * 0.92, times, ease: [...eases] }),
          animate(HIND, wing, { duration: seconds * 0.92, delay: seconds * 0.08, times, ease: [...eases] }),
          animate(
            "[data-part=butterfly]",
            { rotate: [0, -14, -14, 4, 0], scale: [1, 0.94, 0.94, 1.03, 1] },
            { duration: seconds, times: [0, 0.26, 0.52, 0.8, 1], ease: "easeInOut" },
          ),
        ])
      },
    },
  },
  render: () => (
    <g data-part="butterfly" style={pivot("50% 50%")}>
      <path data-part="hind-left" d={LEFT.hind} style={pivot("100% 50%")} />
      <path data-part="hind-right" d={RIGHT.hind} style={pivot("0% 50%")} />
      <path data-part="fore-left" d={LEFT.fore} style={pivot("100% 50%")} />
      <path data-part="fore-right" d={RIGHT.fore} style={pivot("0% 50%")} />
      <g stroke={slot.accent}>
        <path d="M12 7v11" />
        <path data-part="antenna-left" d="M12 7l-2-4" style={pivot("100% 100%")} />
        <path data-part="antenna-right" d="M12 7l2-4" style={pivot("0% 100%")} />
      </g>
    </g>
  ),
})
