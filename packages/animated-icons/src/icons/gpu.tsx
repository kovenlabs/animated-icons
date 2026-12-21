"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    gpu: "spin" | "seat" | "turn"
  }
}

/** The two fans' centres, 2 clear of the shroud and of each other. */
const FANS = [8, 16]

/**
 * A fan of four blades about (x, 11), one per diagonal: 60° sectors of a true circle, 3 out from the hub.
 * A quarter turn maps it onto itself.
 */
const blades = (x: number) =>
  [
    [2.9, 0.78, 0.78, 2.9],
    [-0.78, 2.9, -2.9, 0.78],
    [-2.9, -0.78, -0.78, -2.9],
    [0.78, -2.9, 2.9, -0.78],
  ]
    .map(([ax, ay, bx, by]) => `M${x} 11l${ax} ${ay}A3 3 0 0 1 ${x + bx!} ${11 + by!}Z`)
    .join("")

/** 2 colors: card, bracket and contacts (primary), fans (accent). */
export const Gpu = createAnimatedIcon({
  name: "gpu",
  category: "development",
  keywords: ["graphics card", "video card", "rendering", "machine learning", "compute", "hardware", "gaming pc", "cuda"],
  slots: { primary: "card + bracket", accent: "fans" },
  defaultVariant: "spin",
  variants: {
    // the fans spin up hard and wind down, the card trembling and glowing under load
    spin: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=fan]", { rotate: [0, 1080] }, { duration: seconds, ease: ease.inOut }),
          animate("[data-part=glow]", { opacity: [0, 1, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate(
            "[data-part=card]",
            { y: [0, 0, -0.6, 0.6, -0.6, 0.6, -0.6, 0.6, 0, 0] },
            { duration: seconds, times: [0, 0.3, 0.36, 0.42, 0.48, 0.54, 0.6, 0.66, 0.72, 1], ease: "linear" },
          ),
        ]),
    },
    // pulled up at one end out of its slot, then pushed home: it lands with a squash that kicks the fans
    // round a quarter turn, which leaves them looking just as they were
    seat: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=card]",
            { x: [0, 1.5, 1.5, 0, 0], y: [0, -0.6, -0.6, 0, 0], rotate: [0, -7, -7, 0, 0], scaleY: [1, 1, 1, 0.8, 1] },
            { duration: seconds, times: [0, 0.3, 0.42, 0.58, 0.8], ease: ["easeOut", "linear", ease.in, ease.overshoot] },
          ),
          animate(
            "[data-part=fan]",
            { rotate: [0, 0, 90, 90, 0] },
            { duration: seconds, times: [0, 0.54, 0.95, 0.999, 1], ease: ["linear", ease.out, "linear", snap] satisfies Easing[] },
          ),
        ]),
    },
    // swings round on its bracket like a door, foreshortened, and springs back flat with the fans still
    // turning
    turn: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=card]",
            { scaleX: [1, 0.4, 0.4, 1.04, 1], skewY: [0, -13, -13, 1, 0] },
            { duration: seconds, times: [0, 0.35, 0.48, 0.8, 1], ease: ["easeInOut", "linear", "easeInOut", "easeInOut"] },
          ),
          animate("[data-part=fan]", { rotate: [0, 360] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
  },
  render: () => (
    <g data-part="card" style={pivot("0% 100%")}>
      <rect data-part="glow" x="3" y="6" width="18" height="10" fill={slot.accent} fillOpacity={0.25} stroke="none" style={flash()} />
      {/* the shroud hangs off its mounting bracket, with the slot contacts under it */}
      <path d="M2 3v18" />
      <path d="M2 5h20v12H2" />
      <path d="M7 17v3M11 17v3M15 17v3" />
      <g fill={slot.accent} stroke="none">
        {FANS.map((x) => (
          <path key={x} data-part="fan" d={blades(x)} style={pivot("50% 50%")} />
        ))}
      </g>
    </g>
  ),
})
