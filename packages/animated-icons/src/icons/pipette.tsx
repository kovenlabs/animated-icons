"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    pipette: "squeeze" | "dab" | "sample"
  }
}

/** 2 colors: tube + collar (primary), bulb and the colour it draws up (accent). */
export const Pipette = createAnimatedIcon({
  name: "pipette",
  category: "design",
  keywords: ["eyedropper", "color picker", "dropper", "sample", "lab", "pick color", "chemistry"],
  slots: { primary: "tube + collar", accent: "bulb + drawn colour" },
  defaultVariant: "squeeze",
  variants: {
    // the bulb is squeezed towards the collar and springs back
    squeeze: {
      duration: 650,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=bulb]",
          { scale: [1, 0.6, 1.15, 1] },
          { duration: seconds, times: [0, 0.35, 0.7, 1], ease: "easeInOut" },
        ),
    },
    // lifted along its own axis, then dabbed down onto the colour
    dab: {
      duration: 650,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=pipette]",
          { x: [0, 1.5, -0.75, 0], y: [0, -1.5, 0.75, 0] },
          { duration: seconds, times: [0, 0.4, 0.7, 1], ease: "easeInOut" },
        ),
    },
    // the bulb is pinched and let go, and the colour climbs the tube behind it; a second pinch sends it back
    // down (hidden while it is too short to read)
    sample: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bulb]",
            { scale: [1, 0.6, 0.6, 1.1, 1, 0.65, 1] },
            {
              duration: seconds,
              times: [0, 0.12, 0.18, 0.45, 0.6, 0.78, 1],
              ease: ["easeOut", "linear", "easeOut", "easeInOut", "easeIn", ease.overshoot],
            },
          ),
          animate(
            "[data-part=colour]",
            { pathLength: [0, 0, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.18, 0.5, 0.62, 0.82, 1], ease: ["linear", "easeOut", "linear", "easeIn", "linear"] },
          ),
          animate(
            "[data-part=colour]",
            { opacity: [0, 0, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.18, 0.2, 0.79, 0.82, 1], ease: "linear" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="pipette">
      {/* the colour drawn up the middle of the tube, tip to collar: only exists in motion */}
      <path data-part="colour" d="M5.5 18.5l8-8" stroke={slot.accent} style={flash()} />
      {/* the tube runs down the diagonal from the collar and tapers to a point at the tip */}
      <path d="M12 9l-8 8-1 4 4-1 8-8" />
      <path d="M10.5 7.5l6 6" />
      {/* the bulb sits on the collar, squared off at its far end; it squeezes towards its base */}
      <path data-part="bulb" d="M12 9l6-6h3v3l-6 6" stroke={slot.accent} style={pivot("17% 83%")} />
    </g>
  ),
})
