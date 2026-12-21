"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "book-open-check": "check" | "hop" | "flip"
  }
}

/** `book-open`'s left page, unchanged. */
const LEFT = "M12 7 9 5H2v13h7l3 2"

/**
 * `book-open`'s right page with its outer edge opened for the check: the top runs out to the corner,
 * the bottom comes back up only to y 16, both ends clear of the tick.
 */
const RIGHT = ["M12 7l3-2h7", "M22 16v2h-7l-3 2"] as const

/** Centred on the right page, its tip on the page's cut edge. */
const CHECK = "M15.5 13l2 2 4-4"

/** 2 colors: pages (primary), spine, check and turning page (accent). */
export const BookOpenCheck = createAnimatedIcon({
  name: "book-open-check",
  family: "book",
  category: "education",
  keywords: ["read", "lesson done", "completed course", "studied", "homework done", "reviewed", "learned"],
  slots: { primary: "pages", accent: "spine + check + turning page" },
  defaultVariant: "check",
  variants: {
    // the check fades out and redraws from its short leg (hidden while too short to read), and the
    // book gives a small nod as it lands
    check: {
      duration: 800,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=check]",
            { opacity: [1, 0, 0, 1] },
            { duration: seconds * 0.45, times: [0, 0.3, 0.45, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=check]",
            { pathLength: [1, 1, 0, 1] },
            { duration: seconds * 0.8, times: [0, 0.18, 0.2, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=book]",
            { scale: [1, 1, 1.05, 1] },
            { duration: seconds, times: [0, 0.6, 0.8, 1], ease: "easeOut" },
          ),
        ]),
    },
    // a small hop that lands with a squash
    hop: {
      duration: 650,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=book]",
          { y: [0, -2.5, 0, 0], scaleY: [1, 1.04, 0.94, 1] },
          { duration: seconds, times: [0, 0.4, 0.7, 1], ease: "easeOut" },
        ),
    },
    // the ticked page lifts and turns over the spine, taking its check with it, and a fresh check pops
    // onto the page underneath
    flip: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=leaf]",
            { scaleX: [1, -1], skewY: [0, -10, 0] },
            { duration: seconds * 0.7, ease: "easeInOut" },
          ),
          animate(
            "[data-part=leaf]",
            { opacity: [0, 1, 1, 0] },
            { duration: seconds * 0.7, times: [0, 0.08, 0.85, 1], ease: "linear" },
          ),
          animate(
            "[data-part=check]",
            { scale: [1, 0, 0, 1.3, 1], opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.06, 0.6, 0.8, 1], ease: ["linear", "linear", ease.overshoot, "easeOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="book" style={pivot("50% 100%")}>
      <path d={LEFT} />
      {RIGHT.map((d) => (
        <path key={d} d={d} />
      ))}
      <path d="M12 7v13" stroke={slot.accent} />
      <path data-part="check" d={CHECK} stroke={slot.accent} style={pivot("40% 100%")} />
      {/* the turning page: `book-open`'s whole right page with the check on it, only there while it turns */}
      <g data-part="leaf" stroke={slot.accent} style={flash("0% 50%")}>
        <path d="M12 7l3-2h7v13h-7l-3 2" />
        <path d={CHECK} />
      </g>
    </g>
  ),
})
