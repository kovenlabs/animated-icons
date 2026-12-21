"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "spell-check": "correct" | "stamp" | "flip"
  }
}

/** 2 colors: letter (primary), tick and the squiggle it clears (accent). */
export const SpellCheck = createAnimatedIcon({
  name: "spell-check",
  category: "text",
  keywords: ["spelling", "spell check", "proofread", "grammar", "typo", "autocorrect", "language", "check"],
  slots: { primary: "letter", accent: "tick + squiggle" },
  defaultVariant: "correct",
  variants: {
    // a typo: the tick goes, a squiggle runs under the letter and it shakes its head; then the squiggle
    // clears and the tick is drawn with a pop
    correct: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden until it has length: a square cap paints a dot at pathLength 0
          animate(
            "[data-part=squiggle]",
            { opacity: [0, 0, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.12, 0.13, 0.5, 0.58, 1] },
          ),
          animate(
            "[data-part=squiggle]",
            { pathLength: [0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.34, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=letter]",
            { x: [0, 0, -1.5, 1.5, -1.5, 1, 0, 0] },
            { duration: seconds, times: [0, 0.22, 0.28, 0.34, 0.4, 0.46, 0.52, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=tick]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.09, 0.58, 0.59, 1] },
          ),
          animate(
            "[data-part=tick]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.57, 0.58, 0.78, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=tick]",
            { scale: [1, 1, 1.22, 1] },
            { duration: seconds, times: [0, 0.7, 0.84, 1], ease: ["linear", "easeOut", "easeInOut"] },
          ),
        ]),
    },
    // the tick lifts toward you and is stamped back down; the letter flattens under the blow and springs up
    stamp: {
      duration: 950,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=tick]",
            { scale: [1, 1.3, 1.3, 0.8, 1], rotate: [0, -10, -10, 3, 0], x: [0, 1.75, 1.75, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.32, 0.42, 0.58, 1],
              ease: ["easeOut", "linear", ease.in, ease.overshoot],
            },
          ),
          animate(
            "[data-part=letter]",
            { scaleY: [1, 1, 0.8, 1.06, 1], scaleX: [1, 1, 1.06, 0.97, 1] },
            {
              duration: seconds,
              times: [0, 0.55, 0.66, 0.82, 1],
              ease: ["linear", "easeOut", "easeInOut", "easeInOut"],
            },
          ),
        ]),
    },
    // the letter is turned over in 3D to check its back, and the tick nods its approval as it comes round
    flip: {
      duration: 1150,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=letter]",
            { scaleX: [1, 0, -1, 0, 1], skewY: [0, 9, 0, -9, 0] },
            {
              duration: seconds * 0.8,
              times: [0, 0.25, 0.5, 0.75, 1],
              ease: ["easeIn", "easeOut", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-part=tick]",
            { scale: [1, 0.55, 0.55, 1.2, 1], rotate: [0, 18, 18, -10, 0] },
            {
              duration: seconds,
              times: [0, 0.25, 0.5, 0.78, 1],
              ease: ["easeInOut", "linear", ease.out, "easeInOut"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="letter" style={pivot("50% 100%")}>
        <path d="M3 16L9 3l6 13M5 12h8" />
      </g>
      <path data-part="tick" d="M12 19l3 3 6-6" stroke={slot.accent} style={pivot("50% 50%")} />
      {/* the typo squiggle, 2 clear of the letter's feet: only seen while the tick is away */}
      <path data-part="squiggle" d="M3 21.5l2-2 2 2 2-2 2 2 2-2 2 2" stroke={slot.accent} style={flash()} />
    </>
  ),
})
