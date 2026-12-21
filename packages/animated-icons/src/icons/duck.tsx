"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    duck: "paddle" | "dabble" | "quack"
  }
}

/** One outline facing right: a cocked tail, a hollow back, the neck pinched under a round head, a full breast. */
const BODY = "M2 11l4 2h4l1-2-1-2V6l3-3h3l3 3v3l-2 2 2 3v3l-3 3H7l-4-3z"

/** 2 colors: body and eye (primary), beak and wing (accent). */
export const Duck = createAnimatedIcon({
  name: "duck",
  category: "animals",
  keywords: ["rubber duck", "bird", "quack", "pond", "duckling", "bath", "debugging", "animal"],
  slots: { primary: "body + eye", accent: "beak + wing" },
  defaultVariant: "paddle",
  variants: {
    // it bobs along on the water, rocking bow and stern over each ripple, with a flick of the wing at every crest
    paddle: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=duck]",
            { rotate: [0, -10, 9, -8, 5, 0], y: [0, -2, 0.5, -2, 0.5, 0], x: [0, 1, 0, 1, 0, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=wing]",
            { rotate: [0, -24, 6, -24, 4, 0] },
            { duration: seconds * 0.92, delay: seconds * 0.05, ease: "easeInOut" },
          ),
        ]),
    },
    // bottoms up: it tips over beak-first to feed, tail in the air and waggling, then rolls upright again
    // and shakes the water off
    dabble: {
      duration: 1400,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=duck]",
            { rotate: [0, -6, 78, 68, 82, 68, 78, -6, 4, 0], scale: [1, 1, 0.92, 0.92, 0.92, 0.92, 0.92, 1, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.1, 0.32, 0.4, 0.48, 0.56, 0.64, 0.82, 0.91, 1],
              ease: "easeInOut",
            },
          ),
          animate(
            "[data-part=wing]",
            { rotate: [0, 0, 0, -30, 0, -20, 0] },
            { duration: seconds, times: [0, 0.3, 0.7, 0.78, 0.86, 0.93, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // three quacks: the beak gapes, the head jerks up with each one and the wing flaps
    quack: {
      duration: 1200,
      run: ({ animate, seconds }) => {
        const quack = { duration: seconds, times: [0, 0.12, 0.26, 0.38, 0.52, 0.64, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=beak-top]", { rotate: [0, -26, 0, -26, 0, -32, 0] }, quack),
          animate("[data-part=beak-bottom]", { rotate: [0, 26, 0, 26, 0, 32, 0] }, quack),
          animate(
            "[data-part=duck]",
            { rotate: [0, -7, 0, -7, 0, -10, 0], scaleY: [1, 1.05, 0.97, 1.05, 0.97, 1.07, 1] },
            quack,
          ),
          animate("[data-part=wing]", { rotate: [0, -26, 0, -26, 0, -34, 0] }, quack),
        ])
      },
    },
  },
  render: () => (
    <g data-part="duck" style={pivot("50% 65%")}>
      {/* two solid mandibles that lie shut on each other and hinge at the face */}
      <g fill={slot.accent} stroke={slot.accent}>
        <path data-part="beak-top" d="M19 6l3 1.5h-3z" style={pivot("0% 100%")} />
        <path data-part="beak-bottom" d="M19 9l3-1.5h-3z" style={pivot("0% 0%")} />
      </g>
      <path d={BODY} />
      <rect x="14" y="6" width="2" height="2" fill={slot.primary} stroke="none" />
      <path data-part="wing" d="M7 16h5l2-2" stroke={slot.accent} style={pivot("100% 0%")} />
    </g>
  ),
})
