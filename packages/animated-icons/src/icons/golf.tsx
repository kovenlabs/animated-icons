"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    golf: "chip" | "wave" | "drive"
  }
}

/** 2 colors: flagstick and hole (primary), pennant and ball (accent). */
export const Golf = createAnimatedIcon({
  name: "golf",
  category: "sports",
  keywords: ["golf flag", "hole in one", "putt", "green", "course", "club", "sport", "tee"],
  slots: { primary: "flagstick + hole", accent: "pennant + ball" },
  defaultVariant: "chip",
  variants: {
    // a hole in one: the ball hops up, arcs into the cup, the flagstick shivers, and the ball pops back out
    chip: {
      clip: false,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ball]",
            {
              x: [0, -4, -8.5, -8.5, -8.5, -4, 0, 0, 0],
              y: [0, -7, -1, -1, -1, -7, 0, -2, 0],
              scale: [1, 1, 0.8, 0, 0, 1, 1, 1, 1],
            },
            {
              duration: seconds,
              times: [0, 0.18, 0.33, 0.38, 0.55, 0.7, 0.84, 0.92, 1],
              ease: ["easeOut", "easeIn", "easeOut", "linear", "easeOut", "easeIn", "easeOut", "easeIn"],
            },
          ),
          animate(
            "[data-part=stick]",
            { rotate: [0, 0, 5, -4, 2, 0, 0] },
            { duration: seconds, times: [0, 0.34, 0.41, 0.48, 0.55, 0.62, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=pennant]",
            { scaleX: [1, 1, 0.7, 1.12, 1, 1], skewY: [0, 0, -10, 8, 0, 0] },
            { duration: seconds, times: [0, 0.34, 0.44, 0.56, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // a gust takes the pennant: it ripples out along the wind while the stick bows with it
    wave: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=pennant]",
            { skewY: [0, -14, 12, -10, 7, 0], scaleX: [1, 0.78, 1.08, 0.84, 1.04, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate("[data-part=stick]", { rotate: [0, 6, 3, 6, 1, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // teed off: the ball flattens and rockets up out of the frame, then drops back in and bounces to its lie
    drive: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ball]",
            {
              x: [0, 0, 8, 6, 3, 1.5, 0],
              y: [0, 0, -20, -24, 0, -5, 0],
              scaleX: [1, 0.6, 1, 1, 1.2, 1, 1],
              scaleY: [1, 1.2, 1, 1, 0.75, 1, 1],
            },
            {
              duration: seconds,
              times: [0, 0.12, 0.34, 0.35, 0.62, 0.82, 1],
              ease: ["easeOut", "easeOut", snap, "easeIn", "easeOut", "easeIn"],
            },
          ),
          animate(
            "[data-part=pennant]",
            { scaleX: [1, 1, 0.55, 1.15, 0.85, 1], skewY: [0, 0, -14, 10, -5, 0] },
            { duration: seconds, times: [0, 0.14, 0.35, 0.6, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* the cup, seen from just above: a true ellipse, with the flagstick standing in it */}
      <ellipse cx="8" cy="19" rx="6" ry="3" />
      <g data-part="stick" style={pivot("0% 100%")}>
        <path data-part="pennant" d="M8 3l10 4-10 4Z" stroke={slot.accent} style={pivot("0% 50%")} />
        <path d="M8 2.5V19" />
      </g>
      <circle data-part="ball" cx="19.5" cy="20" r="2" fill={slot.accent} stroke="none" style={pivot("50% 100%")} />
    </>
  ),
})
