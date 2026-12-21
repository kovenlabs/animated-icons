"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "square-code": "compile" | "type" | "tumble"
  }
}

/** 2 colors: box (primary), code brackets (accent). */
export const SquareCode = createAnimatedIcon({
  name: "square-code",
  family: "square",
  category: "development",
  keywords: ["code block", "snippet", "embed", "developer", "programming", "source", "html", "brackets"],
  slots: { primary: "box", accent: "code brackets" },
  defaultVariant: "compile",
  variants: {
    // the brackets shut into a diamond, which spins half a turn, and spring open again as the box kicks;
    // half a turn swaps one bracket for the other, so it snaps back unseen
    compile: {
      duration: 1200,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.22, 0.6, 0.76, 0.9, 1], ease: ["easeIn", "linear", "easeOut", "easeInOut", "linear"] as const }
        return Promise.all([
          animate("[data-part=left]", { x: [0, 2, 2, -0.8, 0, 0] }, { ...timing, ease: [...timing.ease] }),
          animate("[data-part=right]", { x: [0, -2, -2, 0.8, 0, 0] }, { ...timing, ease: [...timing.ease] }),
          animate(
            "[data-part=brackets]",
            { rotate: [0, 0, 180, 180, 0] },
            { duration: seconds, times: [0, 0.2, 0.62, 0.999, 1], ease: ["linear", ease.inOut, "linear", snap] },
          ),
          animate(
            "[data-part=box]",
            { scale: [1, 0.88, 0.88, 1.06, 1] },
            { duration: seconds, times: [0, 0.22, 0.6, 0.76, 1], ease: "easeInOut" },
          ),
        ])
      },
    },
    // typed in: each bracket pops onto the page in turn, and the box dips like a key at every stroke
    type: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...["left", "right"].map((part, i) => {
            const start = 0.1 + i * 0.32
            return animate(
              `[data-part=${part}]`,
              { scale: [0.3, 0.3, 1.25, 1, 1], opacity: [0, 0, 1, 1, 1] },
              { duration: seconds, times: [0, start, start + 0.16, start + 0.3, 1], ease: "easeOut" },
            )
          }),
          animate(
            "[data-part=box]",
            { scale: [1, 1, 0.88, 1, 0.88, 1.03, 1], y: [0, 0, 1, 0, 1, 0, 0] },
            { duration: seconds, times: [0, 0.1, 0.22, 0.4, 0.54, 0.74, 0.9], ease: "easeOut" },
          ),
        ]),
    },
    // the box hops and tumbles head over heels like a card, its brackets spread by the spin, and lands
    // with a squash
    tumble: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=turn]",
            { scaleY: [1, 1, 0, 1, 0, 1, 1], skewX: [0, 0, 8, 0, -8, 0, 0] },
            { duration: seconds, times: [0, 0.12, 0.26, 0.4, 0.54, 0.68, 1], ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "linear"] },
          ),
          animate(
            "[data-part=box]",
            { scaleY: [1, 0.86, 0.9, 0.9, 0.84, 1], scaleX: [1, 1.05, 0.9, 0.9, 1.05, 1] },
            { duration: seconds, times: [0, 0.12, 0.3, 0.55, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="box" style={pivot("50% 100%")}>
      <g data-part="turn" style={pivot("50% 50%")}>
        <path d="M3 3h18v18H3Z" />
        <g data-part="brackets" stroke={slot.accent} style={pivot("50% 50%")}>
          <path data-part="left" d="M10 8l-3 4 3 4" style={pivot("50% 50%")} />
          <path data-part="right" d="M14 8l3 4-3 4" style={pivot("50% 50%")} />
        </g>
      </g>
    </g>
  ),
})
