"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    jellyfish: "pulse" | "drift" | "zap"
  }
}

/** The bell is a genuinely round dome, a true half-circle (centre (12, 12), r 9), with a scalloped hem. */
const BELL = "M3 12a9 9 0 0 1 18 0l-3 2-3-2-3 2-3-2-3 2z"

/** One rippling tentacle hangs from each low point of the hem. */
const TENTACLES = [6, 12, 18]
const ALL = TENTACLES.map((_, i) => `[data-part=tentacle-${i}]`).join(", ")

/** 2 colors: bell (primary), tentacles and sparks (accent). */
export const Jellyfish = createAnimatedIcon({
  name: "jellyfish",
  category: "animals",
  keywords: ["medusa", "sea", "ocean", "sting", "tentacles", "marine", "aquarium", "float"],
  slots: { primary: "bell", accent: "tentacles + sparks" },
  defaultVariant: "pulse",
  variants: {
    // two swimming strokes: the bell squeezes narrow and drives it upward, the tentacles streaming long
    // behind, then it relaxes wide and sinks with them bunching up
    pulse: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const stroke = { duration: seconds, times: [0, 0.18, 0.44, 0.62, 0.86, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate(
            "[data-part=bell]",
            { scaleX: [1, 0.72, 1.08, 0.72, 1.05, 1], scaleY: [1, 1.12, 0.86, 1.12, 0.92, 1] },
            stroke,
          ),
          animate("[data-part=jellyfish]", { y: [0, -1, 1, -1, 0.5, 0] }, stroke),
          animate(
            "[data-part=tentacles]",
            { scaleX: [1, 0.72, 1.08, 0.72, 1.05, 1], scaleY: [1, 1.12, 0.75, 1.12, 0.85, 1] },
            stroke,
          ),
        ])
      },
    },
    // it drifts on the current, leaning one way then the other, the tentacles rippling after it one by one
    drift: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=jellyfish]",
            { rotate: [0, -11, 11, -6, 0], x: [0, -1.5, 1.5, -0.5, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          ...TENTACLES.map((_, i) =>
            animate(
              `[data-part=tentacle-${i}]`,
              { rotate: [0, 15, -15, 9, 0], skewX: [0, -10, 10, -6, 0] },
              { duration: seconds * 0.86, delay: seconds * 0.07 * i, ease: "easeInOut" },
            ),
          ),
        ]),
    },
    // it stings: the bell flinches tight, the tentacles crackle, their kinks jumping from side to side, and
    // sparks flash on either side of them
    zap: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bell]",
            { scaleX: [1, 0.86, 1.06, 0.96, 1.05, 1], scaleY: [1, 0.9, 1.05, 0.97, 1.04, 1] },
            { duration: seconds, times: [0, 0.15, 0.3, 0.5, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            ALL,
            { scaleX: [1, -1, 1, -1, 1, -1, 1, -1, 1] },
            {
              duration: seconds,
              times: [0, 0.16, 0.24, 0.32, 0.4, 0.5, 0.58, 0.68, 0.78],
              ease: Array.from({ length: 8 }, () => snap),
            },
          ),
          animate(
            "[data-part=tentacles]",
            { scaleY: [1, 0.8, 1.04, 0.96, 1.04, 1] },
            { duration: seconds, times: [0, 0.14, 0.26, 0.45, 0.65, 1], ease: "easeInOut" },
          ),
          ...[0, 1].map((i) =>
            animate(
              `[data-part=spark-${i}]`,
              { opacity: [0, 1, 0, 1, 0], scale: [0.5, 1, 0.8, 1, 0.8] },
              { duration: seconds * 0.5, delay: seconds * (0.22 + 0.12 * i), ease: "easeInOut" },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="jellyfish" style={pivot("50% 30%")}>
      <g data-part="tentacles" stroke={slot.accent} style={pivot("50% 0%")}>
        {TENTACLES.map((x, i) => (
          <path key={x} data-part={`tentacle-${i}`} d={`M${x} 14l-1 3 2 2-1 3`} style={pivot("50% 0%")} />
        ))}
      </g>
      <path data-part="bell" d={BELL} style={pivot("50% 100%")} />
      {/* little bolts in the open water outside the tentacles */}
      <g stroke={slot.accent}>
        <path data-part="spark-0" d="M2.5 16.5v2.5H1V21.5" style={flash()} />
        <path data-part="spark-1" d="M21.5 16.5v2.5H23V21.5" style={flash()} />
      </g>
    </g>
  ),
})
