"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"
import { spin } from "../lib/spin"

declare module "../lib/types" {
  interface IconVariants {
    receipt: "print" | "tear" | "charge"
  }
}

/** The dollar sign turns over twice, winding up and down again. */
const TURN = spin(2, "inOut")

/** 2 colors: paper (primary), dollar sign (accent). */
export const Receipt = createAnimatedIcon({
  name: "receipt",
  category: "commerce",
  keywords: ["invoice", "bill", "purchase", "order", "transaction", "payment", "checkout", "expense"],
  slots: { primary: "paper", accent: "dollar sign" },
  defaultVariant: "print",
  variants: {
    // printed again: the slip fades, then feeds down out of the top edge as if from a till
    print: {
      clip: true,
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=receipt]",
            { y: [0, 0, -18, 0, 0] },
            { duration: seconds, times: [0, 0.2, 0.21, 0.85, 1], ease: ["linear", "linear", ease.out, "linear"] },
          ),
          animate(
            "[data-part=receipt]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.18, 0.2, 0.21, 1], ease: "linear" },
          ),
        ]),
    },
    // torn off along the tear line: the slip is yanked up short while its serrated end hinges open from the
    // left corner, then both come back together
    tear: {
      duration: 850,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slip]",
            { scaleY: [1, 0.8, 0.84, 1], skewX: [0, 4, 3, 0] },
            { duration: seconds, times: [0, 0.35, 0.6, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=stub]",
            { rotate: [0, 8, 6, 0], y: [0, -0.8, -0.8, 0] },
            { duration: seconds, times: [0, 0.35, 0.6, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the total is rung up: the dollar sign turns over twice like a coin, faster than the slip can nod
    charge: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=sign]",
            { scaleX: TURN.scaleX },
            { duration: seconds, times: TURN.times, ease: TURN.ease },
          ),
          animate(
            "[data-part=sign]",
            { scaleY: [1, 1.2, 1.2, 1] },
            { duration: seconds, times: [0, 0.2, 0.6, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=receipt]",
            { scaleY: [1, 0.92, 1.02, 1, 1] },
            { duration: seconds, times: [0, 0.15, 0.35, 0.55, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="receipt" style={pivot("50% 0%")}>
      {/* the slip, open at y 17 where the stub's sides carry on down */}
      <g data-part="slip" style={pivot("50% 0%")}>
        <path d="M4 17V2h16v15" />
        {/* what sets it apart from `receipt-text`: a squared S 2 clear of the paper, its bar showing at the ends */}
        <path data-part="sign" d="M15 7H9v4h6v4H9M12 6v1M12 15v1" stroke={slot.accent} style={pivot("50% 50%")} />
      </g>
      <path data-part="stub" d="M4 17v3l2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2v-3" style={pivot("0% 0%")} />
    </g>
  ),
})
