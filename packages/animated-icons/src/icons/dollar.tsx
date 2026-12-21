"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    dollar: "flip" | "pulse" | "draw"
  }
}

/** 2 colors: S (primary), the bar through it (accent), like the other currency signs. */
export const Dollar = createAnimatedIcon({
  name: "dollar",
  category: "finance",
  keywords: ["money", "currency", "usd", "price", "cost", "payment", "cash", "dollar sign"],
  slots: { primary: "S", accent: "bar" },
  defaultVariant: "flip",
  variants: {
    // tossed like a coin: it hops and turns over once in the air, then lands
    flip: {
      duration: 850,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=sign]",
          { scaleX: [1, -1, 1], y: [0, -2.5, 0] },
          { duration: seconds, ease: "easeInOut" },
        ),
    },
    // two beats, like money ringing up
    pulse: {
      duration: 700,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=sign]",
          { scale: [1, 1.15, 1, 1.1, 1] },
          { duration: seconds, times: [0, 0.2, 0.45, 0.65, 1], ease: ease.out },
        ),
    },
    // written out by hand: the S is drawn in one stroke, then the bar is struck down through it. Each is
    // hidden while too short to read: a square cap paints a dot at length 0
    draw: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=s]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.2, 0.21, 1], ease: "linear" },
          ),
          animate(
            "[data-part=s]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.13, 0.15, 0.62, 1], ease: ["linear", "linear", "easeInOut", "linear"] },
          ),
          animate(
            "[data-part=bar]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.66, 0.67, 1], ease: "linear" },
          ),
          animate(
            "[data-part=bar]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.13, 0.62, 0.78, 1], ease: ["linear", "linear", "easeInOut", "linear"] },
          ),
          animate(
            "[data-part=sign]",
            { scale: [1, 1, 0.9, 1] },
            { duration: seconds, times: [0, 0.76, 0.86, 1], ease: "easeOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="sign" style={pivot("50% 50%")}>
      {/* a faceted S: square shoulders, bevelled bends, point-symmetric about the centre */}
      <path data-part="s" d="M17 5H9.5L6 7.5v2L9.5 12h5l3.5 2.5v2L14.5 19H7" />
      <path data-part="bar" d="M12 2v20" stroke={slot.accent} />
    </g>
  ),
})
