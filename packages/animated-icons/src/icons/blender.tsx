"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    blender: "blend" | "pulse" | "erupt"
  }
}

/** Drops of smoothie thrown out of the open jug. */
const SPLASH = [
  { x: [0, -3, -6], y: [0, -6, -2] },
  { x: [0, -1, -2], y: [0, -7, -8] },
  { x: [0, 2, 3], y: [0, -7, -7] },
  { x: [0, 4, 8], y: [0, -5, 0] },
]

/** 2 colors: blender (primary), smoothie (accent). */
export const Blender = createAnimatedIcon({
  name: "blender",
  category: "food",
  keywords: ["smoothie", "mixer", "juice", "kitchen", "appliance", "blend", "milkshake", "puree"],
  slots: { primary: "jug + base", accent: "smoothie" },
  defaultVariant: "blend",
  variants: {
    // switched on: the motor makes everything buzz, the smoothie churns from side to side and climbs the jug, and the lid
    // chatters; then it winds down and the smoothie slops to a stop
    blend: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=blender]",
            { x: [0, -0.7, 0.7, -0.7, 0.7, -0.7, 0.7, -0.7, 0.7, -0.4, 0.2, 0, 0] },
            { duration: seconds, ease: "linear" },
          ),
          animate(
            "[data-part=smoothie]",
            { scaleY: [1, 1.25, 1.05, 1.25, 1.05, 1.25, 1.05, 0.8, 1.05, 1], scaleX: [1, 0.86, 0.94, 0.86, 0.94, 0.86, 0.94, 1.03, 0.98, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=whirl]",
            { skewY: [0, 18, -18, 18, -18, 18, -18, 12, -7, 3, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=lid]",
            { y: [0, -0.9, 0, -0.9, 0, -0.9, 0, -0.6, 0, 0], rotate: [0, -3, 0, 3, 0, -3, 0, 2, 0, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // three taps on the pulse button: each one kicks the smoothie up the jug and jolts the whole machine
    pulse: {
      duration: 1200,
      run: ({ animate, seconds }) => {
        const beat = {
          duration: seconds,
          times: [0, 0.08, 0.28, 0.36, 0.56, 0.64, 0.86, 1],
          ease: [ease.out, "easeInOut", ease.out, "easeInOut", ease.out, "easeInOut", "easeInOut"] as Easing[],
        }
        return Promise.all([
          animate("[data-part=smoothie]", { scaleY: [1, 1.4, 0.7, 1.4, 0.7, 1.4, 0.85, 1], scaleX: [1, 0.85, 1.03, 0.85, 1.03, 0.85, 1.02, 1] }, beat),
          animate("[data-part=blender]", { scaleY: [1, 0.88, 1.03, 0.88, 1.03, 0.88, 1.02, 1], scaleX: [1, 1.05, 0.98, 1.05, 0.98, 1.05, 0.99, 1] }, beat),
          animate("[data-part=lid]", { y: [0, -1.4, 0, -1.4, 0, -1.4, 0, 0] }, beat),
        ])
      },
    },
    // someone forgot to hold the lid: it blows off tumbling out of the frame, smoothie splashes everywhere, and
    // the lid drops back on with a clunk
    erupt: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=lid]",
            { y: [0, -0.8, 0, -14, -14, 0, 0], rotate: [0, -4, 4, 70, -40, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.08, 0.16, 0.36, 0.5, 0.74, 1],
              ease: ["easeInOut", "easeInOut", ease.out, "linear", ease.in, "linear"],
            },
          ),
          animate(
            "[data-part=smoothie]",
            { scaleY: [1, 0.8, 1.55, 0.6, 0.6, 1.1, 1] },
            {
              duration: seconds,
              times: [0, 0.15, 0.28, 0.42, 0.62, 0.85, 1],
              ease: ["easeInOut", ease.out, "easeInOut", "linear", "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=blender]",
            { scaleY: [1, 0.92, 1.02, 1, 1, 0.92, 1.01, 1], scaleX: [1, 1.04, 0.98, 1, 1, 1.04, 1, 1] },
            { duration: seconds, times: [0, 0.15, 0.24, 0.4, 0.73, 0.78, 0.88, 1], ease: "easeInOut" },
          ),
          ...SPLASH.map((to, i) =>
            animate(
              `[data-part=splash]:nth-of-type(${i + 1})`,
              { ...to, opacity: [0, 1, 0], scale: [0.6, 1.2, 0.8] },
              { duration: seconds * 0.4, delay: seconds * (0.2 + (i % 2) * 0.04), ease: "easeOut" },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g fill={slot.accent} stroke="none">
        {SPLASH.map((_, i) => (
          <circle key={i} data-part="splash" cx={7 + i * 2} cy="6" r="1.25" style={flash()} />
        ))}
      </g>
      <g data-part="blender" style={pivot("50% 100%")}>
        {/* a flared jug with a square handle, standing on its motor */}
        <path d="M3 5l2 10h10l2-10" />
        <path d="M5 15h10l2 6H3Z" />
        <path d="M16.5 8H21v4l-5 1" />
        <g data-part="smoothie" style={pivot("50% 100%")}>
          <path
            data-part="whirl"
            d="M5.7 9.5l2.2-1.2L10 9.5l2.1-1.2 2.2 1.2L13.5 14h-7Z"
            fill={slot.accent}
            stroke="none"
            style={pivot("50% 50%")}
          />
        </g>
        <path data-part="lid" d="M2 5h16M8 5V2h4v3" style={pivot("50% 100%")} />
      </g>
    </>
  ),
})
