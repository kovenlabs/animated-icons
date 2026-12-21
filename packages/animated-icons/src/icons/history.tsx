"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    history: "rewind" | "nudge" | "retrace"
  }
}

/**
 * The dial runs the long way round from 9 o'clock to 12 (a true arc, since a dial is round), then cuts
 * straight back to the arrowhead's corner: the gap at the top-left is where time runs backwards.
 */
const RIM = "M3 12A9 9 0 1 0 12 3L3 8"
/** A right-angled head at the end of the rim: its miter points down-left, against the clock. */
const HEAD = "M3 3v5h4"

/** 2 colors: dial and arrow (primary), hands (accent). */
export const History = createAnimatedIcon({
  name: "history",
  category: "time",
  keywords: ["recent", "past", "undo", "rewind", "log", "activity", "timeline"],
  slots: { primary: "dial + arrow", accent: "hands" },
  defaultVariant: "rewind",
  variants: {
    // the hands sweep one hour backwards round the dial
    rewind: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate("[data-part=hands]", { rotate: [0, -360] }, { duration: seconds, ease: "easeInOut" }),
    },
    // the whole dial is pulled back against the clock, then springs forward to rest
    nudge: {
      duration: 700,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=history]",
          { rotate: [0, -12, 4, 0] },
          { duration: seconds, times: [0, 0.4, 0.75, 1], ease: "easeInOut" },
        ),
    },
    // time is wound back: the rim draws itself again the long way round to the gap, and the arrowhead
    // snaps open where it lands (both hidden while too short to read)
    retrace: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=rim]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.2, 0.26, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=rim]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.15, 0.16, 0.75, 1], ease: ["linear", "linear", "easeInOut", "linear"] },
          ),
          animate(
            "[data-part=head]",
            { scale: [1, 0, 0, 1], opacity: [1, 0, 0, 1] },
            { duration: seconds, times: [0, 0.12, 0.68, 1], ease: ["easeIn", "linear", ease.overshoot] },
          ),
          animate(
            "[data-part=hands]",
            { rotate: [0, 0, -360] },
            { duration: seconds, times: [0, 0.15, 1], ease: ["linear", "easeInOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="history" style={pivot("50% 50%")}>
      <path data-part="rim" d={RIM} />
      {/* the head opens from its corner, (3, 8), the bottom left of its box */}
      <path data-part="head" d={HEAD} style={pivot("0% 100%")} />
      {/* minute hand up, hour hand down-right; they turn together on the centre of the dial (12, 12). Both
          are short enough that their sweep passes inside the arrowhead's foot at (7, 8) */}
      <path data-part="hands" d="M12 8v4l3 1.5" stroke={slot.accent} style={pivot("0% 72.73%")} />
    </g>
  ),
})
