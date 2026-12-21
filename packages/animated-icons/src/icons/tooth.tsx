"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    tooth: "sparkle" | "wiggle" | "brush"
  }
}

/** Flecks of foam thrown off either side of the crown. */
const FOAM = [
  { x: 3, y: 10 },
  { x: 21, y: 9 },
  { x: 4.5, y: 14 },
]

/** 2 colors: tooth (primary), gleam, toothbrush and foam (accent). */
export const Tooth = createAnimatedIcon({
  name: "tooth",
  category: "health",
  keywords: ["dentist", "dental", "teeth", "molar", "oral", "hygiene", "clean", "smile"],
  slots: { primary: "tooth", accent: "gleam + toothbrush" },
  defaultVariant: "sparkle",
  variants: {
    // polished: the tooth puffs up proudly while the star on it winks out, whirls round and flares
    sparkle: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=gleam]",
            { scale: [1, 0, 1.5, 0.9, 1] },
            { duration: seconds, times: [0, 0.22, 0.6, 0.82, 1], ease: ["easeIn", ease.out, "easeInOut", "easeInOut"] },
          ),
          // a quarter turn maps the star onto itself, so it snaps back unseen
          animate(
            "[data-part=gleam]",
            { rotate: [0, 0, 180, 180, 0] },
            { duration: seconds, times: [0, 0.22, 0.75, 0.999, 1], ease: ["linear", "easeOut", "linear", snap] },
          ),
          animate(
            "[data-part=tooth]",
            { scaleX: [1, 0.94, 1.06, 0.98, 1], scaleY: [1, 0.92, 1.03, 0.99, 1] },
            { duration: seconds, times: [0, 0.22, 0.48, 0.72, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // a loose tooth: it rocks in its socket, further each time, pops out with a twist and is pressed back in
    wiggle: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=tooth]",
          {
            rotate: [0, -7, 8, -11, 12, -12, 0, 0],
            y: [0, 0, 0, 0, 0, -5, 0, 0],
            scaleY: [1, 1, 1, 1, 1, 1.04, 0.88, 1],
          },
          {
            duration: seconds,
            times: [0, 0.1, 0.22, 0.34, 0.46, 0.64, 0.84, 1],
            ease: ["easeInOut", "easeInOut", "easeInOut", "easeInOut", "easeOut", "easeIn", "easeOut"],
          },
        ),
    },
    // brushed: it ducks under a toothbrush that scrubs across the crown, rocking it and throwing up foam
    brush: {
      clip: true,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=tooth]",
            { scale: [1, 0.74, 0.74, 0.74, 0.74, 0.74, 1], rotate: [0, 0, 5, -5, 5, 0, 0] },
            { duration: seconds, times: [0, 0.16, 0.32, 0.46, 0.6, 0.76, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=brush]",
            { x: [20, 1, 7, -1, 7, 0, 20], opacity: [0, 1, 1, 1, 1, 1, 0] },
            { duration: seconds * 0.9, times: [0, 0.2, 0.34, 0.5, 0.65, 0.8, 1], ease: "easeInOut" },
          ),
          ...FOAM.map((_, i) =>
            animate(
              `[data-part=foam]:nth-of-type(${i + 1})`,
              { opacity: [0, 1, 1, 0], y: [2, 0, -1, -2], scale: [0.3, 1.1, 1.3, 1.5] },
              { duration: seconds * 0.4, delay: seconds * (0.28 + 0.11 * i), ease: "easeOut" },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* two bumps on the crown, a waist, and two roots */}
      <g data-part="tooth" style={pivot("50% 100%")}>
        <path d="M12 5 8.5 3H6L3 6v5.5L6 15l1 6.5h2.5L11 16h2l1.5 5.5H17l1-6.5 3-3.5V6l-3-3h-2.5Z" />
        <path
          data-part="gleam"
          d="M12 7.5l1.2 2.3 2.3 1.2-2.3 1.2-1.2 2.3-1.2-2.3L8.5 11l2.3-1.2Z"
          fill={slot.accent}
          stroke="none"
          style={pivot("50% 50%")}
        />
      </g>
      {/* only seen while it scrubs: a brush, its handle running out of the frame, and flecks of foam */}
      <g data-part="brush" style={flash()}>
        <path d="M4 2h24" stroke={slot.accent} />
        <path d="M4 3h7v3H4Z" fill={slot.accent} stroke="none" />
      </g>
      <g fill={slot.accent} stroke="none">
        {FOAM.map(({ x, y }) => (
          <circle key={x} data-part="foam" cx={x} cy={y} r="1.25" style={flash()} />
        ))}
      </g>
    </>
  ),
})
