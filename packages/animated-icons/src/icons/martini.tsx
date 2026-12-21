"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    martini: "shake" | "stir" | "clink"
  }
}

/** 2 colors: glass (primary), olive on its pick (accent). */
export const Martini = createAnimatedIcon({
  name: "martini",
  category: "food",
  keywords: ["cocktail", "drink", "bar", "alcohol", "gin", "olive", "happy hour", "party"],
  slots: { primary: "glass", accent: "olive + pick" },
  defaultVariant: "shake",
  variants: {
    // shaken, not stirred: the glass is snatched up and rattled hard, the olive knocking about inside, then set
    // down with a tap that makes the olive hop
    shake: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=glass]",
            {
              rotate: [0, -10, 9, -10, 9, -10, 8, 0, 0],
              y: [0, -1.5, 0.5, -1.5, 0.5, -1.5, 0.5, 0, 0],
              scale: [1, 0.9, 0.9, 0.9, 0.9, 0.9, 0.92, 1, 1],
            },
            { duration: seconds, times: [0, 0.1, 0.19, 0.28, 0.37, 0.46, 0.55, 0.68, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=olive]",
            { rotate: [0, 10, -12, 10, -12, 10, -8, 6, -3, 0], y: [0, 0, 0, 0, 0, 0, 0, -1.5, 0, 0] },
            { duration: seconds, times: [0, 0.13, 0.22, 0.31, 0.4, 0.49, 0.58, 0.76, 0.88, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // stirred with the pick: the olive circles round the glass, coming up close at the front and shrinking away
    // at the back, twice
    stir: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=olive]",
            { rotate: [0, 14, 2, -17, 0, 14, 2, -17, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=fruit]",
            { scale: [1, 1, 1.4, 1, 0.6, 1, 1.4, 1, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          // the whole glass swirls on its foot, following the pick
          animate(
            "[data-part=glass]",
            { rotate: [0, -5, 0, 5, 0, -5, 0, 4, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // raised for a toast: it tips over and meets the other glass with a clink that throws off sparks and leaves
    // it ringing
    clink: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=glass]",
            // raised away from you it shrinks a little, so the tipped rim stays inside the frame
            {
              rotate: [0, -6, 15, 10, 14, 11, 0],
              y: [0, 0, -1, -1, -1, -1, 0],
              x: [0, 0, -2.5, -2.5, -2.5, -2.5, 0],
              scale: [1, 0.96, 0.84, 0.84, 0.84, 0.84, 1],
            },
            {
              duration: seconds,
              times: [0, 0.16, 0.36, 0.45, 0.53, 0.62, 1],
              ease: ["easeInOut", ease.in, "easeOut", "easeInOut", "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=olive]",
            { rotate: [0, 4, -14, 10, -6, 3, 0] },
            { duration: seconds, times: [0, 0.18, 0.42, 0.56, 0.7, 0.84, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=spark]",
            { opacity: [0, 1, 0], scale: [0.3, 1, 1.2] },
            { duration: seconds * 0.3, delay: seconds * 0.35, ease: "easeOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <path data-part="spark" d="M19.5 5l1-2M20.5 9H22M16.5 4V2" stroke={slot.accent} style={flash("0% 100%")} />
      <g data-part="glass" style={pivot("50% 100%")}>
        <path d="M2 5l10 9.5L22 5Z" />
        <path d="M12 14.5V21M7 21h10" />
        {/* the pick leans on the rim and swings about its top end */}
        <g data-part="olive" style={pivot("100% 0%")}>
          <path d="M11 8.5L17 2" stroke={slot.accent} />
          <circle data-part="fruit" cx="11" cy="8.5" r="2" fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
        </g>
      </g>
    </>
  ),
})
