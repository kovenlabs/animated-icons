"use client"

import { steps } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    terminal: "blink" | "type" | "enter"
  }
}

/** 2 colors: window and prompt (primary), cursor line (accent). */
export const Terminal = createAnimatedIcon({
  name: "terminal",
  category: "development",
  keywords: ["console", "shell", "command line", "cli", "bash", "prompt", "command"],
  slots: { primary: "window + prompt", accent: "cursor line" },
  defaultVariant: "blink",
  variants: {
    // the cursor blinks twice, the way a waiting shell does
    blink: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=cursor]",
          { opacity: [1, 0, 0, 1, 1, 0, 0, 1] },
          { duration: seconds, times: [0, 0.02, 0.25, 0.27, 0.5, 0.52, 0.75, 0.77], ease: "linear" },
        ),
    },
    // the line clears and types itself back in, a character at a time; hidden until the first one lands
    type: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cursor]",
            { pathLength: [0, 0, 1] },
            { duration: seconds, times: [0, 0.2, 1], ease: ["linear", steps(5, "start")] },
          ),
          animate(
            "[data-part=cursor]",
            { opacity: [0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.21, 1], ease: "linear" },
          ),
        ]),
    },
    // return is hit: the window takes the thump, the prompt kicks forward, and the line shoots off to the
    // right; a fresh one runs in from the prompt
    enter: {
      duration: 800,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=terminal]",
            { scale: [1, 0.92, 1.03, 1] },
            { duration: seconds * 0.6, times: [0, 0.3, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=prompt]",
            { x: [0, 2, 0], scale: [1, 1.2, 1] },
            { duration: seconds * 0.6, times: [0, 0.35, 1], ease: ["easeOut", ease.overshoot] },
          ),
          animate(
            "[data-part=cursor]",
            { x: [0, 5, 0, 0, 0], scaleX: [1, 0, 0, 0, 1] },
            { duration: seconds, times: [0, 0.28, 0.29, 0.5, 1], ease: ["easeIn", "linear", "linear", ease.out] },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="terminal" style={pivot("50% 50%")}>
      <path d="M3 3h18v18H3Z" />
      <path data-part="prompt" d="M7 8l3 3-3 3" style={pivot("50% 50%")} />
      {/* sits on the prompt's baseline, 2 clear of the window's inner edge */}
      <path data-part="cursor" d="M12 14h5" stroke={slot.accent} style={pivot("0% 50%")} />
    </g>
  ),
})
