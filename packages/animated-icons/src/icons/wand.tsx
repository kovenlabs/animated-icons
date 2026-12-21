"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    wand: "burst" | "flick" | "swirl"
  }
}

/**
 * Five rays fanning off the tip, whose centre is (13, 11): 6 to 9 out from it, 45° apart, symmetrical about
 * the stick's own axis. `from` leads back to the tip, `origin` is each ray's inner end, and `at` staggers a
 * burst from the middle ray outwards. `beat` puts neighbours in opposite step.
 */
const RAYS = [
  { part: "ray-1", d: "M8.75 6.75 6.6 4.6", from: { x: 2.8, y: 2.8 }, origin: "100% 100%", at: 0.2, beat: 0 },
  { part: "ray-2", d: "M13 5V2", from: { x: 0, y: 4 }, origin: "50% 100%", at: 0.1, beat: 1 },
  { part: "ray-3", d: "M17.25 6.75l2.15-2.15", from: { x: -2.8, y: 2.8 }, origin: "0% 100%", at: 0, beat: 0 },
  { part: "ray-4", d: "M19 11h3", from: { x: -4, y: 0 }, origin: "0% 50%", at: 0.1, beat: 1 },
  { part: "ray-5", d: "M17.25 15.25l2.15 2.15", from: { x: -2.8, y: -2.8 }, origin: "0% 0%", at: 0.2, beat: 0 },
] as const

/** Two loops of a circle that starts and ends where the wand rests, sampled finely enough to stay round. */
const LOOP = Array.from({ length: 33 }, (_, i) => {
  const angle = (i / 16) * 2 * Math.PI
  return { x: Number((1.25 * Math.sin(angle)).toFixed(3)) || 0, y: Number((1.25 * (1 - Math.cos(angle))).toFixed(3)) || 0 }
})

/** 3 colors: stick (primary), tip (secondary), rays (accent). */
export const Wand = createAnimatedIcon({
  name: "wand",
  category: "design",
  keywords: ["magic", "sparkles", "auto", "enhance", "generate", "ai", "wizard"],
  slots: { primary: "stick", secondary: "tip", accent: "rays" },
  defaultVariant: "burst",
  variants: {
    // the rays shoot out of the tip from the middle of the fan outwards, overshoot and settle in place.
    // Each waits at the tip (scale 0) until its turn, so none blinks out before it bursts
    burst: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...RAYS.map(({ part, from, at }) => {
            const grow = at + (1 - at) * 0.55
            return Promise.all([
              animate(
                `[data-part=${part}]`,
                { x: [from.x, from.x, 0], y: [from.y, from.y, 0] },
                { duration: seconds, times: [0, at, grow], ease: ["linear", ease.out] },
              ),
              animate(
                `[data-part=${part}]`,
                { scale: [0, 0, 1.35, 1] },
                { duration: seconds, times: [0, at, grow, 1], ease: ["linear", ease.out, "easeInOut"] },
              ),
            ])
          }),
          animate(
            "[data-part=tip]",
            { scale: [1, 0.8, 1.15, 1] },
            { duration: seconds, times: [0, 0.12, 0.4, 0.8], ease: "easeInOut" },
          ),
        ]),
    },
    // the wand winds back and flicks forward from the handle, light and all, and the rays flare on the snap
    flick: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=wand]",
            { rotate: [0, -12, 6, -2, 0] },
            { duration: seconds * 0.8, times: [0, 0.35, 0.55, 0.8, 1], ease: ["easeOut", ease.in, "easeInOut", "easeInOut"] },
          ),
          ...RAYS.map(({ part }) =>
            animate(
              `[data-part=${part}]`,
              { scale: [1, 0.4, 1.35, 1] },
              { duration: seconds, times: [0, 0.3, 0.52, 1], ease: ["easeOut", ease.in, "easeInOut"] },
            ),
          ),
        ]),
    },
    // the whole wand stirs two circles in the air while its rays twinkle long and short in turn
    swirl: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=wand]",
            { x: LOOP.map(({ x }) => x), y: LOOP.map(({ y }) => y) },
            { duration: seconds, ease: "linear" },
          ),
          ...RAYS.map(({ part, beat }) =>
            animate(
              `[data-part=${part}]`,
              { scale: beat ? [1, 1.3, 0.3, 1.3, 0.3, 1] : [1, 0.3, 1.3, 0.3, 1.3, 1] },
              { duration: seconds, ease: "easeInOut" },
            ),
          ),
        ]),
    },
  },
  render: () => (
    // swings on the stick's handle end, bottom-left
    <g data-part="wand" style={pivot("7.7% 92.3%")}>
      {/* a slim 45° stick */}
      <path d="M10 11 2.5 18.5l3 3L13 14" />
      {/* the tip, set off from the stick by a band */}
      <path data-part="tip" d="M10 11l3-3 3 3-3 3Z" stroke={slot.secondary} style={pivot("50% 50%")} />
      <g stroke={slot.accent}>
        {RAYS.map(({ part, d, origin }) => (
          <path key={part} data-part={part} d={d} style={pivot(origin)} />
        ))}
      </g>
    </g>
  ),
})
