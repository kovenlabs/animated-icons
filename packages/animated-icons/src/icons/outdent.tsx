"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    outdent: "pull" | "flip" | "sweep"
  }
}

/** `indent`'s paragraph, top to bottom: two full lines around the two indented ones. */
const LINES = [
  { part: "full", d: "M3 3h18" },
  { part: "short", d: "M12 9h9" },
  { part: "short", d: "M12 15h9" },
  { part: "full", d: "M3 21h18" },
] as const

/** 2 colors: text lines (primary), chevron (accent). */
export const Outdent = createAnimatedIcon({
  name: "outdent",
  category: "text",
  keywords: ["outdent", "decrease indent", "unindent", "dedent", "shift tab", "paragraph", "shift left", "format"],
  slots: { primary: "text lines", accent: "chevron" },
  defaultVariant: "pull",
  variants: {
    // the chevron leans in, takes hold, and hauls the two lines out to the left in two tugs
    pull: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=chevron]",
            { x: [0, 4, 1, 2, -1.5, 0] },
            {
              duration: seconds,
              times: [0, 0.24, 0.42, 0.54, 0.74, 1],
              ease: ["easeInOut", ease.out, "easeInOut", ease.out, "easeInOut"],
            },
          ),
          animate(
            "[data-part=short]",
            { scaleX: [1, 0.4, 0.72, 0.66, 1.14, 1] },
            {
              duration: seconds,
              times: [0, 0.24, 0.42, 0.54, 0.74, 1],
              ease: ["easeInOut", ease.out, "easeInOut", ease.out, "easeInOut"],
            },
          ),
        ]),
    },
    // the chevron turns over in 3D to point the wrong way and the lines shrink from it; it flips back and
    // they spring out again
    flip: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=chevron]",
            { scaleX: [1, -1, -1, 1], scaleY: [1, 1.1, 1.1, 1], x: [0, 1, 1, 0] },
            { duration: seconds, times: [0, 0.32, 0.5, 0.82], ease: ["easeInOut", "linear", ease.overshoot] },
          ),
          animate(
            "[data-part=short]",
            { scaleX: [1, 1, 0.45, 0.45, 1.1, 1] },
            {
              duration: seconds,
              times: [0, 0.14, 0.36, 0.56, 0.78, 1],
              ease: ["linear", "easeInOut", "linear", ease.out, "easeInOut"],
            },
          ),
        ]),
    },
    // the whole paragraph is swept off to the left, chevron first, and slides back in from the right
    sweep: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=chevron]",
            { x: [0, 1, -9, -9, 0, 0], scale: [1, 1, 1, 0, 0, 1] },
            {
              duration: seconds,
              times: [0, 0.1, 0.26, 0.27, 0.72, 1],
              ease: ["easeOut", "easeIn", snap, snap, ease.overshoot],
            },
          ),
          ...LINES.map((_, i) =>
            animate(
              `[data-line="${i}"]`,
              { x: [0, 0, -24, 24, 0, 0] },
              {
                duration: seconds,
                times: [0, 0.12 + i * 0.03, 0.4 + i * 0.03, 0.401 + i * 0.03, 0.78 + i * 0.05, 1],
                ease: ["linear", ease.in, snap, ease.out, "linear"],
              },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <>
      {LINES.map(({ part, d }, i) => (
        <path key={d} data-part={part} data-line={i} d={d} style={pivot("100% 50%")} />
      ))}
      <path data-part="chevron" d="M7 8l-4 4 4 4" stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
