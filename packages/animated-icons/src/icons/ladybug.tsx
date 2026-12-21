"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    ladybug: "open" | "crawl" | "flip"
  }
}

/**
 * Seen from above. The shell is genuinely round, so its two wing cases are true half-circles (centre
 * (12, 14), r 7) sharing the seam; each hinges on the seam's top, (12, 7), and swings open from there.
 */
const CASES = [
  { side: "left", d: "M12 7a7 7 0 0 0 0 14z", spots: 7.5, origin: "100% 0%" },
  { side: "right", d: "M12 7a7 7 0 0 1 0 14z", spots: 14.5, origin: "0% 0%" },
] as const

const LEGS = [
  { part: "leg-a", d: "M5 12l-3-2", origin: "100% 100%" },
  { part: "leg-b", d: "M5 16l-3 2", origin: "100% 0%" },
  { part: "leg-b", d: "M19 12l3-2", origin: "0% 100%" },
  { part: "leg-a", d: "M19 16l3 2", origin: "0% 0%" },
] as const

const ALL_LEGS = "[data-part=leg-a], [data-part=leg-b]"

/** 2 colors: shell, head and legs (primary), spots and hind wings (accent). */
export const Ladybug = createAnimatedIcon({
  name: "ladybug",
  category: "animals",
  keywords: ["ladybird", "beetle", "insect", "luck", "garden", "spots", "bug", "spring"],
  slots: { primary: "shell + head + legs", accent: "spots + hind wings" },
  defaultVariant: "open",
  variants: {
    // the wing cases swing open, the hind wings unfold from under them and buzz, lifting it off for a
    // moment, then it lands and the cases clap shut
    open: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const times = [0, 0.2, 0.7, 0.86, 1]
        const eases = [ease.out, "linear", ease.in, "easeOut"] as const
        return Promise.all([
          animate("[data-part=case-left]", { rotate: [0, 34, 34, -2, 0] }, { duration: seconds, times, ease: [...eases] }),
          animate("[data-part=case-right]", { rotate: [0, -34, -34, 2, 0] }, { duration: seconds, times, ease: [...eases] }),
          animate(
            ALL_LEGS,
            { scaleX: [1, 0, 0, 1, 1], opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.1, 0.78, 0.9, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=hind-wings]",
            { opacity: [0, 0, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.12, 0.2, 0.68, 0.76, 1], ease: "linear" },
          ),
          animate(
            "[data-part=hind-wings]",
            { scaleX: [0.2, 0.2, 1, 0.45, 1, 0.45, 1, 0.45, 1, 0.2, 0.2] },
            { duration: seconds, times: [0, 0.12, 0.24, 0.31, 0.38, 0.45, 0.52, 0.59, 0.66, 0.76, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=ladybug]",
            { y: [0, 0.5, -1.5, -0.5, -1.5, 0, 0], scale: [1, 0.95, 0.95, 0.95, 0.95, 1, 1] },
            { duration: seconds, times: [0, 0.15, 0.35, 0.5, 0.66, 0.86, 1], ease: "easeInOut" },
          ),
        ])
      },
    },
    // it trundles about, legs stepping in opposite pairs and the shell swinging from side to side, head first
    crawl: {
      duration: 1200,
      run: ({ animate, seconds }) => {
        const step = { duration: seconds, ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=leg-a]", { rotate: [0, 24, -24, 24, -24, 24, 0] }, step),
          animate("[data-part=leg-b]", { rotate: [0, -24, 24, -24, 24, -24, 0] }, step),
          animate(
            "[data-part=ladybug]",
            { rotate: [0, -10, 10, -10, 8, 0], y: [0, -1, 0.5, -1, 0.5, 0] },
            step,
          ),
        ])
      },
    },
    // it tips over onto its back, spots out of sight, kicks its legs in the air, and rolls upright
    flip: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ladybug]",
            { scaleX: [1, 0.08, 0.95, 0.95, 0.08, 1, 1], rotate: [0, 0, -8, 8, 0, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.14, 0.28, 0.6, 0.74, 0.9, 1],
              ease: ["easeIn", "easeOut", "easeInOut", "easeIn", "easeOut", "linear"],
            },
          ),
          animate(
            "[data-part=spots]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.135, 0.145, 0.735, 0.745, 1], ease: "linear" },
          ),
          animate(
            ALL_LEGS,
            { rotate: [0, 0, 30, -30, 30, -30, 30, 0, 0] },
            { duration: seconds, times: [0, 0.16, 0.24, 0.32, 0.4, 0.48, 0.56, 0.66, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="ladybug" style={pivot("50% 60%")}>
      {LEGS.map(({ part, d, origin }) => (
        <path key={d} data-part={part} d={d} style={pivot(origin)} />
      ))}
      {/* folded away under the shell at rest */}
      <path
        data-part="hind-wings"
        d="M12 9l-4 9 2 3 2-4 2 4 2-3z"
        fill={slot.accent}
        stroke="none"
        style={flash("50% 0%")}
      />
      {CASES.map(({ side, d, spots, origin }) => (
        <g key={side} data-part={`case-${side}`} style={pivot(origin)}>
          <path d={d} />
          <g data-part="spots" fill={slot.accent} stroke="none">
            <rect x={spots} y="11" width="2" height="2" />
            <rect x={spots} y="16" width="2" height="2" />
          </g>
        </g>
      ))}
      <path d="M9 7l1-3h4l1 3z" fill={slot.primary} />
    </g>
  ),
})
