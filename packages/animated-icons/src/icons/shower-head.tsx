"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "shower-head": "rain" | "sway" | "sputter"
  }
}

/** Three jets, 5 apart. Each is two streaks 5 apart, so sliding down one streak's place snaps back unseen. */
const JETS = [9, 14, 19]
const STEP = 5

/** `n` steps of a stream, each a slide down and a snap back: keyframes for a value going `from` to `to`. */
const loop = (n: number, from: number, to: number) => [...Array.from({ length: n }, () => [from, to]).flat(), from]
const timing = (n: number) => ({
  times: [...Array.from({ length: n }, (_, i) => [i / n, (i + 0.999) / n]).flat(), 1],
  ease: Array.from({ length: n * 2 }, (_, i) => (i % 2 === 0 ? ("linear" as const) : snap)),
})

/** 2 colors: pipe and head (primary), water (accent). */
export const ShowerHead = createAnimatedIcon({
  name: "shower-head",
  category: "home",
  keywords: ["shower", "bathroom", "water", "wash", "rinse", "hygiene", "spray", "amenities"],
  slots: { primary: "pipe + head", accent: "water" },
  defaultVariant: "rain",
  variants: {
    // turned on: the water streams steadily down out of the head and off the bottom
    rain: {
      clip: false,
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=near]", { y: loop(4, 0, STEP) }, { duration: seconds, ...timing(4) }),
          animate(
            "[data-part=far]",
            { y: loop(4, 0, 2), opacity: loop(4, 1, 0) },
            { duration: seconds, ...timing(4) },
          ),
          animate(
            "[data-part=fresh]",
            { y: loop(4, 0, STEP - 1), opacity: loop(4, 0, 1), scaleY: loop(4, 0.2, 1) },
            { duration: seconds, ...timing(4) },
          ),
        ]),
    },
    // the head swings on the end of its pipe, and the spray sweeps after it, trailing further the lower it falls
    sway: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=head]", { rotate: [0, 14, -14, 8, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate(
            "[data-part=water]",
            { skewX: [0, 14, -14, 8, 0], x: [0, -2, 2, -1, 0] },
            { duration: seconds, delay: seconds * 0.04, ease: "easeInOut" },
          ),
        ]),
    },
    // an airlock: the water cuts out, the head shudders and swells, then the jets burst out again
    sputter: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=water]",
            { scaleY: [1, 1, 0, 0, 1.15, 1], y: [0, 3, 0, 0, 0, 0], opacity: [1, 0, 0, 1, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.21, 0.6, 0.78, 1], ease: ["easeIn", snap, "linear", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=head]",
            {
              rotate: [0, 0, -7, 7, -7, 7, 0, 0],
              scaleX: [1, 1, 0.96, 1.02, 0.96, 1.06, 1.12, 1],
            },
            { duration: seconds, times: [0, 0.2, 0.28, 0.36, 0.44, 0.52, 0.62, 0.8], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="water" stroke={slot.accent} style={pivot("50% 0%")}>
        {JETS.map((x) => (
          <g key={x}>
            <path data-part="fresh" d={`M${x} 11v1.5`} style={flash("50% 0%")} />
            <path data-part="near" d={`M${x} 15v1.5`} />
            <path data-part="far" d={`M${x} 20v1.5`} />
          </g>
        ))}
      </g>
      {/* a riser up the wall, bent over at the top, and a flared head hanging from it */}
      <path d="M3 22V3h11v3" />
      <path data-part="head" d="M12 6h4l5 5H7Z" style={pivot("50% 0%")} />
    </>
  ),
})
