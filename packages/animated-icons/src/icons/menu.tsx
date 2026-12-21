"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    menu: "slide" | "shorten" | "spread"
  }
}

/** 2 colors: top and bottom lines (primary), middle line (accent). */
export const Menu = createAnimatedIcon({
  name: "menu",
  category: "navigation",
  keywords: ["hamburger", "navigation", "sidebar", "drawer", "lines", "options"],
  slots: { primary: "top + bottom lines", accent: "middle line" },
  defaultVariant: "slide",
  variants: {
    // the lines slide out to the right one after the other, like a drawer being pulled, and follow back in from
    // the left
    slide: {
      clip: true,
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all(
          ["top", "middle", "bottom"].map((part, i) =>
            animate(
              `[data-part=${part}]`,
              { x: [0, -1.5, 22, -22, 0] },
              {
                duration: seconds * 0.76,
                delay: seconds * 0.12 * i,
                times: [0, 0.15, 0.5, 0.501, 1],
                ease: ["easeOut", "easeIn", snap, ease.out],
              },
            ),
          ),
        ),
    },
    // the lines pull in from their right ends to ragged lengths, the middle one furthest, and spring back
    shorten: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all(
          (
            [
              ["top", 0.65],
              ["middle", 0.25],
              ["bottom", 0.45],
            ] as const
          ).map(([part, length], i) =>
            animate(
              `[data-part=${part}]`,
              { scaleX: [1, length, length, 1] },
              {
                duration: seconds * 0.84,
                delay: seconds * 0.08 * i,
                times: [0, 0.35, 0.5, 1],
                ease: ["easeInOut", "linear", ease.overshoot],
              },
            ),
          ),
        ),
    },
    // the outer lines spread apart from the middle and settle back
    spread: {
      duration: 650,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=top]",
            { y: [0, -2, 0.5, 0] },
            { duration: seconds, times: [0, 0.4, 0.75, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=bottom]",
            { y: [0, 2, -0.5, 0] },
            { duration: seconds, times: [0, 0.4, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <path data-part="top" d="M4 6h16" style={pivot("0% 50%")} />
      <path data-part="middle" d="M4 12h16" stroke={slot.accent} style={pivot("0% 50%")} />
      <path data-part="bottom" d="M4 18h16" style={pivot("0% 50%")} />
    </>
  ),
})
