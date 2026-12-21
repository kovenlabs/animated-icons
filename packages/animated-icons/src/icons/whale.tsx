"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    whale: "spout" | "breach" | "slap"
  }
}

/** A blunt-headed body facing left, its back sweeping up to a tail that ends at (19, 8), where the fluke hinges. */
const BODY = "M2 13l3-4h6l4 4 3-1 1-4 2 5-3 6-3 2H6l-4-4z"

/** Drops thrown off the spout: they start at its two tips and arc out and down, clear of the back. */
const DROPS = [
  { part: "drop-left", cx: 4, x: [0, -1.5, -2.5], y: [0, -0.5, 4] },
  { part: "drop-right", cx: 12, x: [0, 1, 1.5], y: [0, -0.5, 3] },
]

/** 2 colors: body and eye (primary), spout and tail fluke (accent). */
export const Whale = createAnimatedIcon({
  name: "whale",
  category: "animals",
  keywords: ["ocean", "sea", "marine", "mammal", "orca", "spout", "moby dick", "docker"],
  slots: { primary: "body + eye", accent: "spout + tail fluke" },
  defaultVariant: "spout",
  variants: {
    // it holds its breath, the spout sinking away, swells, and blows: the jet shoots up tall and throws a
    // drop off either side, then settles, the tail flicking with the effort
    spout: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=spout]",
            { scaleY: [1, 0, 0, 1.3, 1.1, 1.3, 1], scaleX: [1, 0.3, 0.3, 1.2, 1.1, 1.2, 1], opacity: [1, 0, 0, 1, 1, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.14, 0.38, 0.52, 0.62, 0.72, 1],
              ease: ["easeIn", "linear", ease.out, "easeInOut", "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=whale]",
            { scaleY: [1, 1.06, 0.88, 1.02, 1], scaleX: [1, 0.98, 1.04, 1, 1] },
            { duration: seconds, times: [0, 0.34, 0.48, 0.7, 1], ease: ["easeInOut", ease.in, "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=fluke]",
            { rotate: [0, 10, -22, 14, 0] },
            { duration: seconds, times: [0, 0.34, 0.5, 0.74, 1], ease: "easeInOut" },
          ),
          ...DROPS.map(({ part, x, y }) =>
            animate(
              `[data-part=${part}]`,
              { x, y, opacity: [0, 1, 0] },
              { duration: seconds * 0.4, delay: seconds * 0.5, times: [0, 0.35, 1], ease: ["easeOut", "easeIn"] },
            ),
          ),
        ]),
    },
    // it dives, tail in the air, out through the bottom left, then breaches: up from below, nose high, over
    // the top and down with a splash
    breach: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=swim]",
            { x: [0, 1, -16, 12, 0, 0], y: [0, -1, 24, 24, -3, 0] },
            {
              duration: seconds,
              times: [0, 0.12, 0.42, 0.43, 0.76, 1],
              ease: ["easeOut", "easeIn", "linear", "easeOut", ease.inOut],
            },
          ),
          animate(
            "[data-part=whale]",
            { rotate: [0, 6, -40, 42, 16, 0] },
            { duration: seconds, times: [0, 0.12, 0.42, 0.43, 0.76, 1], ease: ["easeOut", "easeOut", "linear", "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=fluke]",
            { rotate: [0, -16, 20, -20, 16, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=spout]",
            { scaleY: [1, 0, 0, 1.25, 1], opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.1, 0.72, 0.88, 1], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
    // lobtailing: it tips nose-down, raises its tail and slaps the water with it twice
    slap: {
      duration: 1200,
      run: ({ animate, seconds }) => {
        const times = [0, 0.18, 0.32, 0.52, 0.66, 1]
        const eases = ["easeOut", ease.in, "easeOut", ease.in, "easeOut"] as const
        return Promise.all([
          animate("[data-part=whale]", { rotate: [0, -13, 8, -13, 8, 0] }, { duration: seconds, times, ease: [...eases] }),
          animate(
            "[data-part=fluke]",
            { rotate: [0, 26, -30, 26, -30, 0], scaleY: [1, 0.8, 1.15, 0.8, 1.15, 1] },
            { duration: seconds, times, ease: [...eases] },
          ),
          animate(
            "[data-part=spout]",
            { scaleY: [1, 0.6, 1.2, 0.6, 1.2, 1] },
            { duration: seconds, times, ease: "easeInOut" },
          ),
        ])
      },
    },
  },
  render: () => (
    <g data-part="swim">
      <g data-part="whale" style={pivot("40% 80%")}>
        {/* the fluke is solid; its box is x 15..22, so its root, x 19, is at 57% */}
        <path
          data-part="fluke"
          d="M19 8l-4-3 4 .5L22 4z"
          fill={slot.accent}
          stroke={slot.accent}
          style={pivot("57% 100%")}
        />
        <path d={BODY} />
        <rect x="6" y="13" width="2" height="2" fill={slot.primary} stroke="none" />
        <path data-part="spout" d="M8 5V4L5 2M8 4l3-2" stroke={slot.accent} style={pivot("50% 100%")} />
      </g>
      <g fill={slot.accent} stroke="none">
        {DROPS.map(({ part, cx }) => (
          <circle key={part} data-part={part} cx={cx} cy="2.5" r="1.25" style={flash()} />
        ))}
      </g>
    </g>
  ),
})
