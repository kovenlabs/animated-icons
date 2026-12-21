"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    octopus: "wave" | "jet" | "look"
  }
}

/** The head is a genuinely round dome, so its top is a true half-circle (centre (12, 9), r 7). */
const HEAD = "M6 14l-1-3V9a7 7 0 0 1 14 0v2l-1 3z"

/** Four arms, each hanging from the head's flat hem and curling outwards; each pivots on its root. */
const ARMS = [
  { part: "arm-1", side: -1, d: "M7 14v2l-2 2H2", origin: "100% 0%" },
  { part: "arm-2", side: -1, d: "M10 14v4l-2 3H5", origin: "100% 0%" },
  { part: "arm-3", side: 1, d: "M14 14v4l2 3h3", origin: "0% 0%" },
  { part: "arm-4", side: 1, d: "M17 14v2l2 2h3", origin: "0% 0%" },
] as const

/** 2 colors: head and eyes (primary), arms (accent). */
export const Octopus = createAnimatedIcon({
  name: "octopus",
  category: "animals",
  keywords: ["tentacles", "sea", "ocean", "squid", "kraken", "marine", "octopod", "multitask"],
  slots: { primary: "head + eyes", accent: "arms" },
  defaultVariant: "wave",
  variants: {
    // a wave runs through the arms from one side to the other and back, each curling up as it passes,
    // while the whole body rolls with the swell
    wave: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...ARMS.map(({ part, side }, i) =>
            animate(
              `[data-part=${part}]`,
              { rotate: [0, -20 * side, 10 * side, -20 * side, 0], scaleY: [1, 0.85, 1.05, 0.85, 1] },
              { duration: seconds * 0.76, delay: seconds * 0.08 * i, ease: "easeInOut" },
            ),
          ),
          animate(
            "[data-part=octopus]",
            { y: [0, -1, 0.5, -1, 0], rotate: [0, -6, 6, -4, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // jet propulsion: it swells and gathers its arms, then shoots up out of the frame with them streaming
    // behind, and floats back up from below, arms spreading as it brakes
    jet: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) => {
        const times = [0, 0.22, 0.46, 0.461, 0.8, 1]
        return Promise.all([
          animate(
            "[data-part=octopus]",
            { y: [0, 2, -26, 26, -1, 0], scaleY: [1, 0.84, 1.25, 1.2, 0.96, 1], scaleX: [1, 1.06, 0.84, 0.86, 1.03, 1] },
            { duration: seconds, times, ease: ["easeInOut", ease.in, "linear", "easeOut", "easeInOut"] },
          ),
          ...ARMS.map(({ part, side }) =>
            animate(
              `[data-part=${part}]`,
              { scaleX: [1, 1.05, 0.35, 0.35, 1.1, 1], rotate: [0, -14 * side, 0, 0, -12 * side, 0] },
              { duration: seconds, times, ease: "easeInOut" },
            ),
          ),
        ])
      },
    },
    // it has a good look round: the eyes swing to one side and the other across the dome, the head
    // leaning after them and the arms trailing the opposite way, then it blinks
    look: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const look = { duration: seconds, times: [0, 0.18, 0.4, 0.58, 0.78, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=eyes]", { x: [0, -2, -2, 2, 2, 0] }, look),
          animate("[data-part=head]", { skewX: [0, 8, 8, -8, -8, 0] }, look),
          ...ARMS.map(({ part }) => animate(`[data-part=${part}]`, { rotate: [0, -10, -6, 10, 6, 0] }, look)),
          animate(
            "[data-part=eye]",
            { scaleY: [1, 1, 0.1, 1, 0.1, 1] },
            { duration: seconds, times: [0, 0.78, 0.83, 0.88, 0.93, 1], ease: "easeInOut" },
          ),
        ])
      },
    },
  },
  render: () => (
    <g data-part="octopus" style={pivot("50% 50%")}>
      <g stroke={slot.accent}>
        {ARMS.map(({ part, d, origin }) => (
          <path key={part} data-part={part} d={d} style={pivot(origin)} />
        ))}
      </g>
      <g data-part="head" style={pivot("50% 100%")}>
        <path d={HEAD} />
        <g data-part="eyes" fill={slot.primary} stroke="none">
          <rect data-part="eye" x="8" y="9" width="2" height="2" style={pivot("50% 50%")} />
          <rect data-part="eye" x="14" y="9" width="2" height="2" style={pivot("50% 50%")} />
        </g>
      </g>
    </g>
  ),
})
