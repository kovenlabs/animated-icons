"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    penguin: "waddle" | "flap" | "slide"
  }
}

/** Head and body in one upright, bottom-heavy outline. */
const BODY = "M6 10V6l4-4h4l4 4v4l1 4v3l-3 3H8l-3-3v-3z"

/** 2 colors: body, flippers and eyes (primary), beak and feet (accent). */
export const Penguin = createAnimatedIcon({
  name: "penguin",
  category: "animals",
  keywords: ["bird", "antarctica", "ice", "winter", "linux", "tux", "waddle", "animal"],
  slots: { primary: "body + flippers + eyes", accent: "beak + feet" },
  defaultVariant: "waddle",
  variants: {
    // it waddles on the spot: the body rolls from foot to foot, the free foot lifting and the flippers
    // held out for balance
    waddle: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const step = { duration: seconds, times: [0, 0.14, 0.38, 0.62, 0.86, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=penguin]", { rotate: [0, -9, 9, -9, 7, 0], x: [0, -0.5, 0.5, -0.5, 0.5, 0] }, step),
          animate("[data-part=foot-right]", { y: [0, -2, 0, -2, 0, 0] }, step),
          animate("[data-part=foot-left]", { y: [0, 0, -2, 0, -2, 0] }, step),
          animate("[data-part=flipper-left]", { rotate: [0, 4, 22, 4, 22, 0] }, step),
          animate("[data-part=flipper-right]", { rotate: [0, -22, -4, -22, -4, 0] }, step),
        ])
      },
    },
    // it tries to take off: a crouch, a frantic flapping hop that gets it nowhere, and a thud
    flap: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=penguin]",
            { y: [0, 0, -2, -1, -2, 0, 0], scaleY: [1, 0.86, 0.94, 0.92, 0.94, 0.86, 1], scaleX: [1, 1.04, 0.9, 0.92, 0.9, 1.04, 1] },
            {
              duration: seconds,
              times: [0, 0.16, 0.34, 0.48, 0.62, 0.8, 1],
              ease: ["easeInOut", ease.out, "easeInOut", "easeInOut", ease.in, "easeOut"],
            },
          ),
          animate(
            "[data-part=flipper-left]",
            { rotate: [0, -8, 60, 5, 60, 5, 60, 5, 0] },
            { duration: seconds * 0.85, ease: "easeInOut" },
          ),
          animate(
            "[data-part=flipper-right]",
            { rotate: [0, 8, -60, -5, -60, -5, -60, -5, 0] },
            { duration: seconds * 0.85, ease: "easeInOut" },
          ),
        ]),
    },
    // it flops onto its belly and toboggans out to the right, then slides in from the left and pops back up
    slide: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slide]",
            { x: [0, -1, 1, 26, -26, 0, 0], y: [0, 0, 2, 2, 2, 2, 0] },
            {
              duration: seconds,
              times: [0, 0.1, 0.26, 0.46, 0.461, 0.76, 1],
              ease: ["easeOut", "easeIn", "easeIn", "linear", "easeOut", ease.overshoot],
            },
          ),
          animate(
            "[data-part=penguin]",
            { rotate: [0, -8, 90, 90, 0], scale: [1, 1, 0.9, 0.9, 1] },
            { duration: seconds, times: [0, 0.1, 0.26, 0.76, 1], ease: ["easeOut", "easeIn", "linear", ease.overshoot] },
          ),
          animate(
            "[data-part=flipper-left], [data-part=flipper-right]",
            { scaleX: [1, 1, 0.4, 0.4, 1] },
            { duration: seconds, times: [0, 0.1, 0.26, 0.76, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="slide">
      <g data-part="penguin" style={pivot("50% 60%")}>
        <g stroke={slot.accent}>
          <path data-part="foot-left" d="M7 21h3" />
          <path data-part="foot-right" d="M14 21h3" />
        </g>
        {/* the flippers hinge on the shoulders */}
        <path data-part="flipper-left" d="M5.5 12l-3 4" style={pivot("100% 0%")} />
        <path data-part="flipper-right" d="M18.5 12l3 4" style={pivot("0% 0%")} />
        <path d={BODY} />
        <g fill={slot.primary} stroke="none">
          <rect x="9" y="6" width="2" height="2" />
          <rect x="13" y="6" width="2" height="2" />
          <path d="M10 9.5h4L12 12.5z" fill={slot.accent} />
        </g>
      </g>
    </g>
  ),
})
