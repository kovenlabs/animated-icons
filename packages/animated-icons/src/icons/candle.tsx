"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    candle: "flicker" | "snuff" | "melt"
  }
}

/** 2 colors: candle and dish (primary), flame, its glow and dripping wax (accent). */
export const Candle = createAnimatedIcon({
  name: "candle",
  category: "home",
  keywords: ["flame", "light", "wax", "candlelight", "scent", "vigil", "relax", "decor"],
  slots: { primary: "candle + dish", accent: "flame + glow + wax" },
  defaultVariant: "flicker",
  variants: {
    // a draught catches the flame: it leans, stretches tall, ducks and rights itself, its light throbbing on either side
    flicker: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=flame]",
            {
              skewX: [0, -24, 20, -14, 22, -6, 0],
              scaleY: [1, 0.7, 1.12, 0.8, 1.1, 0.92, 1],
              scaleX: [1, 1.3, 0.85, 1.25, 0.9, 1.05, 1],
            },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=glow]",
            { opacity: [0, 0.4, 1, 0.4, 1, 0.5, 0], scaleX: [0.3, 0.7, 1.3, 0.7, 1.3, 0.8, 0.3] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // blown out: the flame is swept aside, a curl of smoke climbs off the wick, and it catches again
    snuff: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=flame]",
            { skewX: [0, 14, -40, 0, 0, 0, 0], scale: [1, 1.1, 0, 0, 1.35, 0.92, 1] },
            {
              duration: seconds,
              times: [0, 0.12, 0.28, 0.66, 0.8, 0.9, 1],
              ease: ["easeOut", ease.in, snap, ease.out, "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=smoke]",
            { opacity: [0, 1, 1, 0], y: [2, 0.5, -0.5, -2], skewX: [0, 14, -14, 10] },
            { duration: seconds * 0.45, delay: seconds * 0.24, ease: "easeOut" },
          ),
        ]),
    },
    // it burns down fast: a bead of wax runs, the candle sinks into its dish with the flame riding down, then it grows back
    melt: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.5, 0.68, 1] }
        return Promise.all([
          animate(
            "[data-part=wax]",
            { scaleY: [1, 0.53, 0.53, 1], scaleX: [1, 1.12, 1.12, 1] },
            { ...timing, ease: ["easeInOut", "linear", ease.out] },
          ),
          animate("[data-part=lit]", { y: [0, 4, 4, 0] }, { ...timing, ease: ["easeInOut", "linear", ease.out] }),
          animate(
            "[data-part=flame]",
            { scaleY: [1, 1.2, 0.85, 1.15, 1], skewX: [0, -10, 10, -8, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=drip]",
            { opacity: [0, 1, 1, 0], y: [0, 0, 4, 4.5], scaleY: [0.4, 1.1, 1.5, 0.5] },
            { duration: seconds * 0.45, delay: seconds * 0.05, times: [0, 0.25, 0.85, 1], ease: "easeIn" },
          ),
        ])
      },
    },
  },
  render: () => (
    <>
      <path data-part="smoke" d="M12 9V7l1.5-2L11 2.5" style={flash("50% 100%")} />
      <g stroke={slot.accent}>
        <path data-part="glow" d="M6 6H3.5" style={flash("100% 50%")} />
        <path data-part="glow" d="M18 6h2.5" style={flash("0% 50%")} />
      </g>
      <path data-part="wax" d="M9 19v-8.5h6V19" style={pivot("50% 100%")} />
      <rect data-part="drip" x="17" y="11" width="2" height="2.5" fill={slot.accent} stroke="none" style={flash("50% 0%")} />
      <g data-part="lit">
        <path d="M12 10.5V8.5" />
        {/* a faceted teardrop, standing on the wick */}
        <path
          data-part="flame"
          d="M12 1.5l3 4.25L13.5 8.5h-3L9 5.75Z"
          fill={slot.accent}
          stroke="none"
          style={pivot("50% 100%")}
        />
      </g>
      <path d="M3 19h18l-2.5 3h-13Z" />
    </>
  ),
})
