"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    submarine: "cruise" | "dive" | "periscope"
  }
}

/** 2 colors: hull and tower (primary), periscope, portholes, propeller and bubbles (accent). */
export const Submarine = createAnimatedIcon({
  name: "submarine",
  category: "transport",
  keywords: ["sub", "navy", "underwater", "ocean", "sea", "dive", "periscope", "u-boat"],
  slots: { primary: "hull + tower", accent: "periscope + portholes + propeller" },
  defaultVariant: "cruise",
  variants: {
    // under way: the propeller whirls edge-on, bubbles stream off behind it and the boat porpoises gently
    cruise: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=propeller]",
            { scaleY: [1, -1, 1, -1, 1, -1, 1, -1, 1, -1, 1] },
            { duration: seconds, ease: "linear" },
          ),
          animate(
            "[data-part=submarine]",
            { x: [0, 1, 1, 1, 0], y: [0, -1.5, 1, -1, 0], rotate: [0, -5, 4, -2, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          ...[0, 1, 2].map((i) =>
            animate(
              `[data-part=bubble]:nth-of-type(${i + 1})`,
              { opacity: [0, 1, 1, 0], x: [1, 0, -1, -1.5], y: [2, 0, -3, -4.5], scale: [0.4, 1, 1.2, 1.4] },
              { duration: seconds * 0.5, delay: seconds * (0.06 + 0.2 * i), ease: "easeOut" },
            ),
          ),
        ]),
    },
    // crash dive: the bow drops, it slides away under the frame, then breaches bow-first and slaps down level
    dive: {
      clip: true,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=submarine]",
            { y: [0, 0, 24, 24, -2, 0.8, 0], x: [0, 0, 5, -5, 0, 0, 0], rotate: [0, 14, 24, -24, -12, 3, 0] },
            {
              duration: seconds,
              times: [0, 0.18, 0.46, 0.461, 0.76, 0.9, 1],
              ease: ["easeOut", "easeIn", snap, "easeOut", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-part=propeller]",
            { scaleY: [1, -1, 1, -1, 1, -1, 1, -1, 1] },
            { duration: seconds, ease: "linear" },
          ),
        ]),
    },
    // the periscope slips down into the tower, pops up tall, and turns to look behind and ahead again
    periscope: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=periscope]",
            { scaleY: [1, 0.1, 1.15, 1, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.44, 0.9, 1], ease: ["easeIn", ease.out, "easeInOut", "linear", "linear"] },
          ),
          animate(
            "[data-part=scope]",
            { scaleX: [1, 1, -1, -1, 1] },
            { duration: seconds, times: [0, 0.46, 0.6, 0.76, 0.92], ease: "easeInOut" },
          ),
          animate(
            "[data-part=submarine]",
            { y: [0, 1.5, 0, 0, 0], scaleY: [1, 0.95, 1.03, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.5, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g fill={slot.accent} stroke="none">
        <rect data-part="bubble" x="3" y="8" width="2" height="2" style={flash()} />
        <rect data-part="bubble" x="5.5" y="6" width="2" height="2" style={flash()} />
        <rect data-part="bubble" x="2" y="5" width="2" height="2" style={flash()} />
      </g>
      <g data-part="submarine" style={pivot("50% 65%")}>
        <g data-part="periscope" stroke={slot.accent} style={pivot("50% 100%")}>
          {/* mast and eyepiece; it turns about the mast, its left edge */}
          <path data-part="scope" d="M13 8V3h3.5" style={pivot("0% 50%")} />
        </g>
        {/* a tower on a long hull, blunt at the bow and drawn in at the stern */}
        <path d="M9.5 12V8h7v4" />
        <path d="M9 12h9.5l3.5 3v2l-3.5 3H9l-4-3v-2Z" />
        <path data-part="propeller" d="M2.5 13v6" stroke={slot.accent} style={pivot("50% 50%")} />
        <path d="M5 16H2.5" />
        <g fill={slot.accent} stroke="none">
          <circle cx="10.5" cy="16" r="1.25" />
          <circle cx="16" cy="16" r="1.25" />
        </g>
      </g>
    </>
  ),
})
