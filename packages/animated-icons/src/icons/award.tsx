"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    award: "flutter" | "spin" | "pin"
  }
}

/** A five-pointed star centred in the medal. */
const STAR = "M12 5.8 12.8 7.8 14.9 7.9 13.2 9.2 13.8 11.2 12 10.1 10.2 11.2 10.8 9.2 9.2 7.9 11.2 7.8Z"

/** 3 colors: medal (primary), ribbon (secondary), star (accent). */
export const Award = createAnimatedIcon({
  name: "award",
  category: "social",
  keywords: ["medal", "badge", "achievement", "prize", "certificate", "rosette", "honor"],
  slots: { primary: "medal", secondary: "ribbon", accent: "star" },
  defaultVariant: "flutter",
  variants: {
    // the ribbon tails sway under the medal, pinned where they meet it
    flutter: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=ribbon]",
          { skewX: [0, 14, -10, 5, 0], scaleY: [1, 0.94, 1.03, 0.98, 1] },
          { duration: seconds, ease: "easeInOut" },
        ),
    },
    // the medal turns once on its vertical axis, like a coin
    spin: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate("[data-part=medal]", { scaleX: [1, -1, 1] }, { duration: seconds, ease: "easeInOut" }),
    },
    // pinned on your chest: the rosette comes up toward you, presses flat with its tails squashing out
    // under it, and the star turns to its next point as it settles
    pin: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=medal]",
            { scale: [1, 1.18, 0.9, 1.04, 1] },
            { duration: seconds, times: [0, 0.35, 0.52, 0.75, 1], ease: ["easeOut", ease.in, "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=ribbon]",
            // moved with the medal's lower rim, which the tails hang from
            { y: [0, 1.2, -1.2, 0.3, 0], scaleX: [1, 0.92, 1.1, 0.98, 1], scaleY: [1, 0.96, 0.76, 1.05, 1] },
            { duration: seconds, times: [0, 0.35, 0.52, 0.75, 1], ease: ["easeOut", ease.in, "easeOut", "easeInOut"] },
          ),
          // a fifth of a turn lands the star on its own pose
          animate(
            "[data-part=star]",
            { rotate: [0, 0, 72, 0] },
            { duration: seconds, times: [0, 0.45, 0.999, 1], ease: ["linear", ease.out, snap] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* one ribbon with a notch, hanging from the medal's rim */}
      <path data-part="ribbon" d="M8.5 13 7 21l5-2.5 5 2.5-1.5-8" stroke={slot.secondary} style={pivot("50% 0%")} />
      <g data-part="medal" style={pivot("50% 50%")}>
        {/* a medal is round, so it gets a true circle */}
        <circle cx="12" cy="8.5" r="5.5" />
        <path data-part="star" d={STAR} fill={slot.accent} stroke="none" style={pivot("50% 55%")} />
      </g>
    </>
  ),
})
