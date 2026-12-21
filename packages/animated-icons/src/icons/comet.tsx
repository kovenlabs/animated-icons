"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    comet: "streak" | "flare" | "swing"
  }
}

/** Three streaks trailing up and to the right, each growing from its head end, the bottom left of its box. */
const TAILS = [
  { part: "tail-left", d: "M8 8l5-5" },
  { part: "tail-mid", d: "M12.5 11.5 21 3" },
  { part: "tail-right", d: "M16 16l5-5" },
]

/** 2 colors: head (primary), core and tail (accent). */
export const Comet = createAnimatedIcon({
  name: "comet",
  category: "nature",
  keywords: ["meteor", "asteroid", "space", "shooting star", "astronomy", "impact", "meteorite", "fast"],
  slots: { primary: "head", accent: "core + tail" },
  defaultVariant: "streak",
  variants: {
    // it draws back, then streaks out through the bottom left with its tail stretched long, and burns in
    // again from the top right, the tail catching up as it brakes
    streak: {
      duration: 1200,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=comet]",
            { x: [0, 2, -26, 26, 0], y: [0, -2, 26, -26, 0] },
            { duration: seconds, times: [0, 0.16, 0.44, 0.441, 1], ease: ["easeOut", ease.in, "linear", ease.out] },
          ),
          animate(
            "[data-part=tail]",
            { scale: [1, 0.55, 1.4, 1.4, 0.7, 1] },
            { duration: seconds, times: [0, 0.16, 0.4, 0.5, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // it flares up: the core pulses twice and each pulse runs out along the streaks, one after another
    flare: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=core]",
            { scale: [1, 0.5, 1.4, 0.7, 1.4, 1] },
            { duration: seconds, times: [0, 0.14, 0.32, 0.5, 0.68, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=head]",
            { scale: [1, 0.92, 1.08, 0.95, 1.08, 1] },
            { duration: seconds, times: [0, 0.14, 0.32, 0.5, 0.68, 1], ease: "easeInOut" },
          ),
          ...["tail-mid", "tail-left", "tail-right"].map((part, i) =>
            animate(
              `[data-part=${part}]`,
              { scale: [1, 0.25, 1, 0.45, 1, 1] },
              {
                duration: seconds * 0.86,
                delay: seconds * 0.07 * i,
                times: [0, 0.18, 0.4, 0.58, 0.8, 1],
                ease: "easeInOut",
              },
            ),
          ),
        ]),
    },
    // it swings a full lap on its orbit, shrinking away as it rounds the far side and rushing back large
    swing: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=comet]",
            { rotate: [0, -360], scale: [1, 0.5, 1] },
            { duration: seconds, ease: ease.inOut },
          ),
          animate("[data-part=tail]", { scale: [1, 1.25, 0.8, 1] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
  },
  render: () => (
    // its box is x 3..21, y 3..21, so it swings about the middle of the frame
    <g data-part="comet" style={pivot("50% 50%")}>
      <g data-part="tail" stroke={slot.accent} style={pivot("0% 100%")}>
        {TAILS.map(({ part, d }) => (
          <path key={part} data-part={part} d={d} style={pivot("0% 100%")} />
        ))}
      </g>
      {/* a round head with a glowing core: true circles */}
      <g data-part="head" style={pivot("50% 50%")}>
        <circle cx="8" cy="16" r="5" />
        <circle data-part="core" cx="8" cy="16" r="2" fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
