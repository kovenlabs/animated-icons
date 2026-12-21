"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    owl: "tilt" | "hoot" | "turn"
  }
}

/**
 * The eyes are round, so they are true circles: two r 4 discs that touch each other and both flanks. The
 * brow is solid, filling everything between the ear tufts and the discs.
 */
const TUFTS = "M4 9V3l4 2h8l4-2v6"
const BROW = `${TUFTS}A4 4 0 0 0 16 5A4 4 0 0 0 12 9A4 4 0 0 0 8 5A4 4 0 0 0 4 9Z`

/** 2 colors: head and body (primary), eyes and beak (accent). */
export const Owl = createAnimatedIcon({
  name: "owl",
  category: "animals",
  keywords: ["bird", "night", "wise", "wisdom", "hoot", "nocturnal", "night owl", "animal"],
  slots: { primary: "head + body", accent: "eyes + beak" },
  defaultVariant: "tilt",
  variants: {
    // the puzzled owl: its head tips right over to one side, then the other, blinking at the end of each tilt
    tilt: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=head]",
            { rotate: [0, 24, 24, -24, -24, 0] },
            { duration: seconds, times: [0, 0.18, 0.4, 0.6, 0.8, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=pupil]",
            { scaleY: [1, 1, 0.1, 1, 1, 0.1, 1, 1] },
            { duration: seconds, times: [0, 0.22, 0.28, 0.35, 0.64, 0.7, 0.77, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // two hoots: it puffs itself up, eyes wide, and the beak drops open with each call
    hoot: {
      duration: 1200,
      run: ({ animate, seconds }) => {
        const call = { duration: seconds, times: [0, 0.12, 0.28, 0.44, 0.56, 0.8, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate(
            "[data-part=owl]",
            { scaleX: [1, 0.94, 1.08, 0.95, 1.08, 1, 1], scaleY: [1, 0.9, 1.05, 0.92, 1.05, 0.98, 1] },
            call,
          ),
          animate("[data-part=pupil]", { scale: [1, 0.6, 1.5, 0.7, 1.5, 1, 1] }, call),
          animate("[data-part=beak]", { scaleY: [1, 0.7, 1.5, 0.8, 1.5, 1, 1] }, call),
        ])
      },
    },
    // it turns all the way round on its perch: edge-on, a glimpse of the feathers down its back, edge-on again, and
    // it settles its feathers with a shake
    turn: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=owl]",
            { scaleX: [1, 0.06, 0.94, 0.94, 0.06, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.18, 0.34, 0.42, 0.58, 0.74, 1],
              ease: ["easeIn", "easeOut", "linear", "easeIn", "easeOut", "linear"],
            },
          ),
          // the face only shows while the front does; it swaps at the edge-on moments
          animate(
            "[data-part=face]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.175, 0.185, 0.575, 0.585, 1], ease: "linear" },
          ),
          animate(
            "[data-part=back]",
            { opacity: [0, 0, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.175, 0.185, 0.575, 0.585, 1], ease: "linear" },
          ),
          animate(
            "[data-part=head]",
            { rotate: [0, 0, 10, -8, 4, 0] },
            { duration: seconds, times: [0, 0.7, 0.78, 0.86, 0.93, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="owl" style={pivot("50% 100%")}>
      <path d="M4 9v7l5 5h6l5-5V9" />
      {/* two rows of feathers, only seen from behind */}
      <path data-part="back" d="M8 9l2 2 2-2 2 2 2-2M9 14l3 3 3-3" style={flash()} />
      {/* the head turns about the point between the eyes, (12, 9): its box is x 4..20, y 3..17.5 */}
      <g data-part="head" style={pivot("50% 41.4%")}>
        <path d={TUFTS} />
        <g data-part="face">
          <path d={BROW} fill={slot.primary} stroke="none" />
          <circle cx="8" cy="9" r="4" />
          <circle cx="16" cy="9" r="4" />
          <g fill={slot.accent} stroke="none">
            <circle data-part="pupil" cx="8" cy="9" r="1.5" style={pivot("50% 50%")} />
            <circle data-part="pupil" cx="16" cy="9" r="1.5" style={pivot("50% 50%")} />
            <path data-part="beak" d="M10 14h4l-2 3.5z" style={pivot("50% 0%")} />
          </g>
        </g>
      </g>
    </g>
  ),
})
