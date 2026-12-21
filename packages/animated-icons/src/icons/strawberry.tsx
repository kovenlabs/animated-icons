"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    strawberry: "twirl" | "pluck" | "ripen"
  }
}

/**
 * Seeds in two staggered rows, 4 apart, so a quarter turn carries each to the next one's place. The last of a
 * row slides round the edge, and a hidden one slides in from behind to take the first one's place.
 */
const SEEDS = [
  { x: 7, y: 12 },
  { x: 11, y: 12 },
  { x: 15, y: 12, last: true },
  { x: 9, y: 16 },
  { x: 13, y: 16, last: true },
]
const INCOMING = [
  { x: 3, y: 12 },
  { x: 5, y: 16 },
]

/** Three quarter turns, each a slide and an unseen snap back. */
const turns = {
  times: [0, 0.332, 0.333, 0.665, 0.666, 0.999, 1],
  ease: ["easeIn", snap, "linear", snap, "easeOut", snap] as Easing[],
}

/** 2 colors: berry and seeds (primary), leafy crown (accent). */
export const Strawberry = createAnimatedIcon({
  name: "strawberry",
  category: "food",
  keywords: ["berry", "fruit", "sweet", "summer", "jam", "dessert", "red", "food"],
  slots: { primary: "berry + seeds", accent: "leafy crown" },
  defaultVariant: "twirl",
  variants: {
    // twirled by its crown: the seeds stream round the berry and the leaves swing edge-on and back
    twirl: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=seed]", { x: [0, 4, 0, 4, 0, 4, 0] }, { duration: seconds, ...turns }),
          animate(
            "[data-part=last]",
            { x: [0, 4, 0, 4, 0, 4, 0], opacity: [1, 0, 1, 0, 1, 0, 1], scaleX: [1, 0.3, 1, 0.3, 1, 0.3, 1] },
            { duration: seconds, ...turns },
          ),
          animate(
            "[data-part=incoming]",
            { x: [0, 4, 0, 4, 0, 4, 0], opacity: [0, 1, 0, 1, 0, 1, 0], scaleX: [0.3, 1, 0.3, 1, 0.3, 1, 0.3] },
            { duration: seconds, ...turns },
          ),
          animate(
            "[data-part=crown]",
            { scaleX: [1, 0.35, 1, 0.35, 1, 0.35, 1.12, 1] },
            { duration: seconds, times: [0, 0.18, 0.33, 0.46, 0.6, 0.72, 0.88, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // picked by the crown: the leaves are tugged up first, the berry stretches after them, then drops back with
    // a squash and the leaves flop down on top
    pluck: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=berry]",
            {
              y: [0, 0.5, -0.5, -0.5, 0, 0, 0],
              scaleY: [1, 0.86, 1.05, 1, 0.8, 1.04, 1],
              scaleX: [1, 1.05, 0.9, 0.98, 1.12, 0.98, 1],
            },
            {
              duration: seconds,
              times: [0, 0.14, 0.34, 0.5, 0.68, 0.84, 1],
              ease: ["easeInOut", ease.out, "easeInOut", ease.in, "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=crown]",
            { scaleY: [1, 0.7, 1.15, 1.05, 0.6, 1.1, 1], scaleX: [1, 1.1, 0.75, 0.95, 1.2, 0.95, 1] },
            {
              duration: seconds,
              times: [0, 0.12, 0.3, 0.48, 0.72, 0.87, 1],
              ease: ["easeInOut", ease.out, "easeInOut", ease.in, "easeOut", "easeInOut"],
            },
          ),
        ]),
    },
    // ripens: it swells up from a small bud, and the seeds pop out over its skin one after another
    ripen: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=berry]",
            { scale: [1, 0.6, 1.08, 0.97, 1] },
            { duration: seconds, times: [0, 0.25, 0.55, 0.75, 1], ease: ["easeInOut", ease.out, "easeInOut", "easeInOut"] },
          ),
          ...SEEDS.map((_, i) =>
            animate(
              `[data-part=seeds] > :nth-child(${i + 1})`,
              { scale: [1, 0, 0, 1.7, 1] },
              {
                duration: seconds,
                times: [0, 0.15, 0.4 + i * 0.07, 0.52 + i * 0.07, 0.66 + i * 0.07],
                ease: ["easeIn", "linear", "easeOut", "easeInOut"],
              },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="berry" style={pivot("50% 100%")}>
      <path d="M6.5 7h11L21 10v3l-4 6-5 3-5-3-4-6v-3Z" />
      <g data-part="seeds" fill={slot.primary} stroke="none">
        {SEEDS.map(({ x, y, last }) => (
          <rect key={`${x}-${y}`} data-part={last ? "last" : "seed"} x={x} y={y} width="2" height="2" style={pivot("50% 50%")} />
        ))}
        {INCOMING.map(({ x, y }) => (
          <rect key={`${x}-${y}`} data-part="incoming" x={x} y={y} width="2" height="2" style={flash()} />
        ))}
      </g>
      {/* five leaf tips over the shoulders */}
      <path
        data-part="crown"
        d="M4 3l4 1.5 4-3 4 3L20 3l-3.5 6.5L12 8 7.5 9.5Z"
        fill={slot.accent}
        stroke="none"
        style={pivot("50% 100%")}
      />
    </g>
  ),
})
