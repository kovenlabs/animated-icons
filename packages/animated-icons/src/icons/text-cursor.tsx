"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "text-cursor": "blink" | "select" | "pinch"
  }
}

/** 1 color. */
export const TextCursor = createAnimatedIcon({
  name: "text-cursor",
  family: "text",
  category: "text",
  keywords: ["text cursor", "i-beam", "caret", "insertion point", "type", "input", "edit text", "pointer"],
  slots: { primary: "cursor" },
  defaultVariant: "blink",
  variants: {
    // blinks like a caret waiting for the next key: it snaps shut to nothing, twice, and springs back tall
    blink: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cursor]",
            { opacity: [1, 1, 0, 0, 1, 1, 0, 0, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.1, 0.16, 0.32, 0.36, 0.54, 0.6, 0.76, 0.8, 1],
              ease: "linear",
            },
          ),
          animate(
            "[data-part=cursor]",
            { scaleY: [1, 1, 0.75, 0.75, 1.06, 1, 0.75, 0.75, 1.06, 1] },
            {
              duration: seconds,
              times: [0, 0.1, 0.16, 0.32, 0.42, 0.54, 0.6, 0.76, 0.88, 1],
              ease: "easeOut",
            },
          ),
        ]),
    },
    // dragged from left to right, leaning into the pull, with the selection highlight opening up behind it
    select: {
      duration: 1400,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cursor]",
            { x: [0, -5, -5, 5, 5, 0], skewX: [0, 6, 0, -8, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.2, 0.28, 0.6, 0.78, 1],
              ease: ["easeInOut", "linear", "easeInOut", "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=highlight]",
            { scaleX: [0, 0, 1, 1, 1], opacity: [0, 0.3, 0.3, 0.3, 0] },
            {
              duration: seconds,
              times: [0, 0.28, 0.6, 0.72, 0.8],
              ease: ["linear", "easeInOut", "linear", "easeOut"],
            },
          ),
        ]),
    },
    // the two serifs are pinched together, the stem folding between them, and spring apart past their rest
    pinch: {
      duration: 950,
      clip: false,
      run: ({ animate, seconds }) => {
        const options = {
          duration: seconds,
          times: [0, 0.34, 0.46, 0.68, 0.84, 1],
          ease: ["easeInOut" as const, "linear" as const, ease.out, "easeInOut" as const, "easeInOut" as const],
        }
        return Promise.all([
          animate("[data-part=top]", { y: [0, 6, 6, -1, 0.5, 0], scaleX: [1, 1.15, 1.15, 0.92, 1.03, 1] }, options),
          animate("[data-part=bottom]", { y: [0, -6, -6, 1, -0.5, 0], scaleX: [1, 1.15, 1.15, 0.92, 1.03, 1] }, options),
          animate("[data-part=stem]", { scaleY: [1, 0.25, 0.25, 1.125, 0.94, 1] }, options),
        ])
      },
    },
  },
  render: () => (
    <>
      <rect
        data-part="highlight"
        x="7"
        y="5"
        width="10"
        height="14"
        fill={slot.primary}
        stroke="none"
        style={flash("0% 50%")}
      />
      {/* an I-beam: serifs that split off the stem at both ends */}
      <g data-part="cursor" style={pivot("50% 50%")}>
        <path data-part="top" d="M7 2h3l2 2 2-2h3" style={pivot("50% 0%")} />
        <path data-part="stem" d="M12 4v16" style={pivot("50% 50%")} />
        <path data-part="bottom" d="M7 22h3l2-2 2 2h3" style={pivot("50% 100%")} />
      </g>
    </>
  ),
})
