"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    sparkles: "twinkle" | "spin" | "burst"
  }
}

/** 2 colors: large sparkle (primary), small sparkles (accent). */
export const Sparkles = createAnimatedIcon({
  name: "sparkles",
  category: "social",
  keywords: ["magic", "ai", "new", "shine", "stars", "special", "generate"],
  slots: { primary: "large sparkle", accent: "small sparkles" },
  defaultVariant: "twinkle",
  variants: {
    // each sparkle dims and flares in turn, largest first
    twinkle: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=sparkle]",
          { scale: [1, 0.5, 1.15, 1] },
          { duration: seconds * 0.55, delay: stagger(seconds * 0.22), ease: "easeInOut" },
        ),
    },
    // the large sparkle turns a full circle and lands; the small ones pop as it settles
    spin: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-sparkle=large]", { rotate: [0, 360] }, { duration: seconds, ease: ease.inOut }),
          animate(
            "[data-sparkle=small]",
            { scale: [1, 1, 1.2, 1] },
            { duration: seconds, times: [0, 0.6, 0.8, 1], ease: "easeOut" },
          ),
        ]),
    },
    // everything is drawn into the middle and winks out, then the large sparkle bursts open and throws the
    // small ones back out to their places
    burst: {
      clip: false, // the small ones only travel between their places and the middle
      duration: 1100,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.3, 0.38, 0.65, 1] }
        const bursts = ["easeIn", "linear", ease.out, "easeInOut"] as const
        return Promise.all([
          animate(
            "[data-sparkle=large]",
            { scale: [1, 0, 0, 1.12, 1] },
            { ...timing, ease: [...bursts] },
          ),
          // half a turn lands the four points on themselves, so it snaps back to rest unseen
          animate(
            "[data-sparkle=large]",
            { rotate: [0, 180, 0] },
            { duration: seconds, times: [0, 0.6, 1], ease: ["easeInOut", snap] },
          ),
          ...[
            { part: "plus", x: -7, y: 7 },
            { part: "dot", x: 5, y: -5 },
          ].map(({ part, x, y }) =>
            animate(
              `[data-small=${part}]`,
              { x: [0, x, x, -x * 0.12, 0], y: [0, y, y, -y * 0.12, 0], scale: [1, 0, 0, 1.25, 1] },
              { ...timing, ease: [...bursts] },
            ),
          ),
        ])
      },
    },
  },
  render: () => (
    <>
      {/* a four-pointed star: long arms on the axes, pinched in between */}
      <path
        data-part="sparkle"
        data-sparkle="large"
        d="M10 7l1.5 5.5L17 14l-5.5 1.5L10 21l-1.5-5.5L3 14l5.5-1.5Z"
        style={pivot("50% 50%")}
      />
      <path data-part="sparkle" data-sparkle="small" data-small="plus" d="M18 3v6M15 6h6" stroke={slot.accent} style={pivot("50% 50%")} />
      <path
        data-part="sparkle"
        data-sparkle="small"
        data-small="dot"
        d="M4.5 18 6 19.5 4.5 21 3 19.5Z"
        fill={slot.accent}
        stroke="none"
        style={pivot("50% 50%")}
      />
    </>
  ),
})
