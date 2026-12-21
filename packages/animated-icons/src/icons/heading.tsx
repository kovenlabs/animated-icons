"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    heading: "build" | "levels" | "turn"
  }
}

/** One full turn about the vertical axis, sampled with an eased angle: the near post looms, the far one shrinks. */
const TURN = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24
  return 2 * Math.PI * (t * t * (3 - 2 * t))
})
const LOOM = 0.16

/** 1 color. */
export const Heading = createAnimatedIcon({
  name: "heading",
  category: "text",
  keywords: ["heading", "title", "header", "h1", "headline", "section title", "typography", "format"],
  slots: { primary: "letter" },
  defaultVariant: "build",
  variants: {
    // built like a frame: the posts sink away, shoot up from the baseline one after the other, and the
    // crossbar locks them together
    build: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=post-l]",
            { scaleY: [1, 0.12, 1.1, 1, 1] },
            { duration: seconds, times: [0, 0.25, 0.48, 0.62, 1], ease: ["easeIn", ease.out, "easeInOut", "linear"] },
          ),
          animate(
            "[data-part=post-r]",
            { scaleY: [1, 0.12, 0.12, 1.1, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.25, 0.36, 0.6, 0.74, 1],
              ease: ["easeIn", "linear", ease.out, "easeInOut", "linear"],
            },
          ),
          animate(
            "[data-part=bar]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.1, 0.6, 0.61, 1] },
          ),
          animate(
            "[data-part=bar]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.59, 0.6, 0.85, 1], ease: "easeOut" },
          ),
        ]),
    },
    // stepped through the heading levels: down to an h3, up to an h2, then the full h1 lands with a punch
    levels: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=letter]",
          { scale: [1, 0.5, 0.5, 0.75, 0.75, 1.12, 1] },
          {
            duration: seconds,
            times: [0, 0.18, 0.34, 0.46, 0.6, 0.76, 1],
            ease: ["easeInOut", "linear", ease.overshoot, "linear", ease.out, "easeInOut"],
          },
        ),
    },
    // the H turns right round like a sign on a pole, each post looming as it swings to the front
    turn: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=letter]", { scaleX: TURN.map(Math.cos) }, { duration: seconds, ease: "linear" }),
          animate(
            "[data-part=post-l]",
            { scaleY: TURN.map((a) => 1 + LOOM * Math.sin(a)), y: TURN.map((a) => (16 * LOOM * Math.sin(a)) / 2) },
            { duration: seconds, ease: "linear" },
          ),
          animate(
            "[data-part=post-r]",
            { scaleY: TURN.map((a) => 1 - LOOM * Math.sin(a)), y: TURN.map((a) => (-16 * LOOM * Math.sin(a)) / 2) },
            { duration: seconds, ease: "linear" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="letter" style={pivot("50% 100%")}>
      <path data-part="post-l" d="M6 4v16" style={pivot("50% 100%")} />
      <path data-part="post-r" d="M18 4v16" style={pivot("50% 100%")} />
      <path data-part="bar" d="M6 12h12" style={pivot("0% 50%")} />
    </g>
  ),
})
