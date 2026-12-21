"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    bee: "buzz" | "waggle" | "sting"
  }
}

/** A plump body flying right, drawn out at the back into the point of the sting. */
const BODY = "M2 15l5-5h9l4 3v4l-4 3H7z"

const WINGS = "[data-part=wing-back], [data-part=wing-front]"

/** 2 colors: body and wings (primary), stripes (accent). */
export const Bee = createAnimatedIcon({
  name: "bee",
  category: "animals",
  keywords: ["honey", "bumblebee", "insect", "buzz", "pollinator", "wasp", "hive", "sting"],
  slots: { primary: "body + wings", accent: "stripes" },
  defaultVariant: "buzz",
  variants: {
    // it hovers, wings a blur, bobbing up and down with its nose dipping and lifting
    buzz: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            WINGS,
            { scaleY: [1, 0.3, 1, 0.3, 1, 0.3, 1, 0.3, 1, 0.3, 1, 0.3, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=bee]",
            { y: [0, -1, 2, -1, 1, 0], x: [0, 1, 0, -1, 0, 0], rotate: [0, -8, 6, -6, 3, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate("[data-part=antenna]", { rotate: [0, 14, -14, 14, -8, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // the waggle dance: it shuffles forward shaking its tail, turns about, shakes its way back and turns again
    waggle: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bee]",
            { x: [0, 1.5, 1.5, -1.5, 0], scaleX: [1, 1, -1, -1, 1] },
            { duration: seconds, times: [0, 0.3, 0.46, 0.8, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=body]",
            { rotate: [0, 12, -12, 12, -12, 0, 0, 12, -12, 12, -12, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.05, 0.12, 0.19, 0.26, 0.32, 0.46, 0.52, 0.59, 0.66, 0.73, 0.8, 1],
              ease: "easeInOut",
            },
          ),
          animate(WINGS, { scaleY: [1, 0.55, 1, 0.55, 1, 0.55, 1, 0.55, 1] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // cornered, it whips round so its sting points at you, winds up, jabs twice, and turns back
    sting: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bee]",
            { scaleX: [1, -1, -1, -1, -1, -1, -1, 1], x: [0, 0, -0.5, 3, 0, 3, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.18, 0.32, 0.4, 0.52, 0.6, 0.74, 1],
              ease: ["easeInOut", "easeOut", ease.in, "easeOut", ease.in, "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=body]",
            { rotate: [0, 0, -14, -14, 0, 0] },
            { duration: seconds, times: [0, 0.15, 0.32, 0.6, 0.76, 1], ease: "easeInOut" },
          ),
          animate(
            WINGS,
            { scaleY: [1, 0.3, 1, 0.3, 1, 0.3, 1, 0.3, 1, 0.3, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="bee" style={pivot("50% 60%")}>
      <g data-part="body" style={pivot("50% 65%")}>
        {/* both wings grow from one point on the back, (11, 10), and beat by folding down towards it */}
        <path data-part="wing-back" d="M11 10 6 7V4l2-1 3 3z" style={pivot("100% 100%")} />
        <path data-part="wing-front" d="M11 10V5l3-3 2 1v3z" style={pivot("0% 100%")} />
        <path data-part="antenna" d="M18 11l1.5-5" style={pivot("0% 100%")} />
        <path d="M9 10v10M13 10v10" stroke={slot.accent} />
        <path d={BODY} />
        <rect x="16" y="13.5" width="2" height="2" fill={slot.primary} stroke="none" />
      </g>
    </g>
  ),
})
