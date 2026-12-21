"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    palette: "dab" | "tilt" | "mix"
  }
}

/**
 * Top-left corners of the four 3×3 paint dots, in an arc from the thumb side round to the top, each with
 * the way to the middle of the palette, where they are mixed.
 */
const DOTS = [
  { x: 5, y: 11, mix: { x: 5, y: -2.5 } },
  { x: 7, y: 6, mix: { x: 3, y: 2.5 } },
  { x: 12, y: 5, mix: { x: -2, y: 3.5 } },
  { x: 16, y: 10, mix: { x: -6, y: -1.5 } },
] as const

/** 2 colors: palette (primary), paint dots (accent). */
export const Palette = createAnimatedIcon({
  name: "palette",
  category: "design",
  keywords: ["paint", "color", "colour", "theme", "art", "swatches", "appearance"],
  slots: { primary: "palette", accent: "paint dots" },
  defaultVariant: "dab",
  variants: {
    // each dot of paint is dabbed in turn: it is wiped away and squirts back fat, while the palette leans
    // from the first dot over to the last
    dab: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=dot]",
            { scale: [1, 0, 1.6, 1] },
            { duration: seconds * 0.55, times: [0, 0.3, 0.7, 1], delay: stagger(seconds * 0.15), ease: "easeOut" },
          ),
          animate(
            "[data-part=palette]",
            { rotate: [0, -5, 5, 0] },
            { duration: seconds, times: [0, 0.25, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // held by the thumb notch, the palette tips one way, then the other, and settles
    tilt: {
      duration: 800,
      run: ({ animate, seconds }) =>
        animate("[data-part=palette]", { rotate: [0, -12, 8, -3, 0] }, { duration: seconds, ease: "easeInOut" }),
    },
    // the paints run together in the middle, are worked into one big blob, and splash back to their places
    mix: {
      duration: 1200,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all(
          DOTS.map(({ mix }, i) =>
            animate(
              `[data-part=dot][data-index="${i}"]`,
              {
                x: [0, mix.x, mix.x, mix.x, 0],
                y: [0, mix.y, mix.y, mix.y, 0],
                scale: [1, 1.2, 2.4, 1.6, 1],
                rotate: [0, 0, 180, 360, 360],
              },
              {
                duration: seconds,
                times: [0, 0.3, 0.45, 0.6, 1],
                ease: [ease.in, "easeOut", "easeInOut", ease.overshoot],
              },
            ),
          ),
        ),
    },
  },
  render: () => (
    <g data-part="palette" style={pivot("75% 80%")}>
      {/* an octagon with a square bite out of the lower right, where the thumb goes */}
      <path d="M7 2h10l5 5v6l-3 3h-5v6H7l-5-5V7Z" />
      <g fill={slot.accent} stroke="none">
        {DOTS.map(({ x, y }, i) => (
          <rect key={x} data-part="dot" data-index={i} x={x} y={y} width="3" height="3" style={pivot("50% 50%")} />
        ))}
      </g>
    </g>
  ),
})
