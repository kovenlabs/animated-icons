"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    volcano: "erupt" | "rumble" | "flow"
  }
}

const CONE = "M2 21 8 10h8l6 11z"

/** Lava spilling over the rim in uneven tongues, tucked under the cone's outline. */
const LAVA = "M8 10h8l2 4-2 2-2-2-2 4-2-4-1.5 1.5-2-2z"

/** The fountain above the crater. */
const JETS = [
  { part: "jet-left", d: "M8 7 6 3", origin: "100% 100%" },
  { part: "jet-mid", d: "M12 6V2", origin: "50% 100%" },
  { part: "jet-right", d: "M16 7l2-4", origin: "0% 100%" },
] as const

/** Rocks flung out beside the fountain, dropping down past the slopes. */
const ROCKS = [
  { part: "rock-left", cx: 3, x: [1, 0, -1], y: [0, -4, 7] },
  { part: "rock-right", cx: 21, x: [-1, 0, 1], y: [0, -4, 7] },
]

/** 2 colors: mountain, rocks and smoke (primary), lava (accent). */
export const Volcano = createAnimatedIcon({
  name: "volcano",
  category: "nature",
  keywords: ["lava", "eruption", "magma", "mountain", "disaster", "crater", "explosion", "geology"],
  slots: { primary: "mountain + rocks + smoke", accent: "lava" },
  defaultVariant: "erupt",
  variants: {
    // the pressure builds as the cone sinks, then it blows: the fountain shoots up tall, rocks arc out on
    // both sides, and the cone rebounds
    erupt: {
      duration: 1400,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cone]",
            { scaleY: [1, 0.84, 1.08, 0.96, 1], scaleX: [1, 1.05, 0.95, 1.01, 1] },
            { duration: seconds, times: [0, 0.28, 0.42, 0.62, 0.85], ease: ["easeInOut", ease.out, "easeInOut", "easeInOut"] },
          ),
          ...JETS.map(({ part }, i) =>
            animate(
              `[data-part=${part}]`,
              { scale: [1, 0, 0, 1.25, 0.7, 1.15, 1], opacity: [1, 0, 0, 1, 1, 1, 1] },
              {
                duration: seconds * 0.94,
                delay: i === 1 ? 0 : seconds * 0.05,
                times: [0, 0.14, 0.3, 0.46, 0.62, 0.78, 1],
                ease: ["easeIn", "linear", ease.out, "easeInOut", "easeInOut", "easeInOut"],
              },
            ),
          ),
          ...ROCKS.map(({ part, x, y }) =>
            animate(
              `[data-part=${part}]`,
              { x, y, rotate: [0, 120, 240], opacity: [0, 1, 0] },
              { duration: seconds * 0.5, delay: seconds * 0.32, times: [0, 0.4, 1], ease: ["easeOut", "easeIn"] },
            ),
          ),
        ]),
    },
    // the ground shakes harder and harder and coughs up two puffs of smoke, then goes quiet
    rumble: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cone]",
            { x: [0, -0.5, 0.5, -1, 1, -1.5, 1.5, -1.5, 1.5, -1, 0.5, 0], rotate: [0, 0, 0, -1, 1, -2, 2, -2, 2, -1, 0, 0] },
            { duration: seconds * 0.85, ease: "easeInOut" },
          ),
          animate(
            "[data-part=fountain]",
            { opacity: [1, 0, 0, 1], scaleY: [1, 0, 0, 1] },
            { duration: seconds, times: [0, 0.12, 0.84, 1], ease: ["easeIn", "linear", "easeOut"] },
          ),
          ...[0, 1].map((i) =>
            animate(
              `[data-part=puff-${i}]`,
              { y: [2, -1, -3], x: i ? [0, 1, 2.5] : [0, -1, -2.5], scale: [0.3, 1, 1.3], opacity: [0, 1, 0] },
              { duration: seconds * 0.42, delay: seconds * (0.16 + 0.26 * i), ease: "easeOut" },
            ),
          ),
        ]),
    },
    // the lava drains back into the crater, wells up over the rim and creeps down the slope, bulging past
    // its line before it cools
    flow: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=lava]",
            { scaleY: [1, 0.05, 0.05, 1.25, 1] },
            { duration: seconds, times: [0, 0.22, 0.34, 0.82, 1], ease: ["easeIn", "linear", "easeOut", "easeInOut"] },
          ),
          ...JETS.map(({ part }, i) =>
            animate(
              `[data-part=${part}]`,
              { scale: [1, 0.35, 1.1, 0.6, 1.1, 1] },
              { duration: seconds * 0.86, delay: seconds * 0.07 * i, ease: "easeInOut" },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="fountain" stroke={slot.accent} style={pivot("50% 100%")}>
        {JETS.map(({ part, d, origin }) => (
          <path key={part} data-part={part} d={d} style={pivot(origin)} />
        ))}
      </g>
      <g data-part="cone" style={pivot("50% 100%")}>
        <path data-part="lava" d={LAVA} fill={slot.accent} stroke="none" style={pivot("50% 0%")} />
        <path d={CONE} />
      </g>
      <g fill={slot.primary} stroke="none">
        {ROCKS.map(({ part, cx }) => (
          <rect key={part} data-part={part} x={cx - 1.5} y="6" width="3" height="3" style={flash()} />
        ))}
      </g>
      {/* smoke is round: true circles */}
      <circle data-part="puff-0" cx="11" cy="5" r="2" style={flash()} />
      <circle data-part="puff-1" cx="13" cy="5" r="2" style={flash()} />
    </>
  ),
})
