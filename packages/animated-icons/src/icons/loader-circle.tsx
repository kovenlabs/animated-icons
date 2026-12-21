"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "loader-circle": "spin" | "chase" | "gyro"
  }
}

/** 1 color. Loops forever with no rest by default, like `loader`: a loader that waits for hover is useless. */
export const LoaderCircle = createAnimatedIcon({
  name: "loader-circle",
  family: "loader",
  category: "status",
  keywords: ["spinner", "loading", "progress", "wait", "busy", "pending", "ring", "throbber"],
  slots: { primary: "arc" },
  defaultVariant: "spin",
  defaults: { trigger: "auto", interval: 0 },
  variants: {
    // the open ring turns at a steady pace, seamlessly
    spin: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate("[data-part=arc]", { rotate: [0, 360] }, { duration: seconds, ease: "linear" }),
    },
    // the tail races round to catch the head until the arc is a stub, then the head runs away again
    chase: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.5, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=arc]", { pathLength: [1, 0.12, 1] }, timing),
          // the head gains 60° while the tail closes 298, then runs the remaining 300 while the tail does 62
          animate("[data-part=arc]", { rotate: [0, 298, 360] }, timing),
        ])
      },
    },
    // the ring spins while it tips back and forth in space like a gyroscope
    gyro: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=arc]", { rotate: [0, 360] }, { duration: seconds, ease: "linear" }),
          animate(
            "[data-part=tilt]",
            { scaleY: [1, 0.4, 1, 1, 1], scaleX: [1, 1, 1, 0.4, 1], rotate: [0, -20, 0, 20, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="tilt" style={pivot("50% 50%")}>
      {/* three quarters of a true circle, clockwise from three o'clock to its leading end at twelve */}
      <path data-part="arc" d="M21 12A9 9 0 1 1 12 3" style={pivot("50% 50%")} />
    </g>
  ),
})
