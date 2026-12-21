"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"
import { SLASH } from "../lib/parts"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "bug-off": "swat" | "struggle" | "belly-up"
  }
}

/** `bug`'s six legs, each pivoting where it meets the body; the two groups swing in opposite tripods. */
const LEGS = [
  { group: "outer", d: "M6 11 3 8", origin: "100% 100%" },
  { group: "middle", d: "M6 15H3", origin: "100% 50%" },
  { group: "outer", d: "M8 17l-3 3", origin: "100% 0%" },
  { group: "outer", d: "M18 11l3-3", origin: "0% 100%" },
  { group: "middle", d: "M18 15h3", origin: "0% 50%" },
  { group: "outer", d: "M16 17l3 3", origin: "0% 0%" },
] as const

/**
 * The `bug`, cut 2px clear of the slash: a 6px band along the slash masks it out. The band is a `slash`
 * part too, so it draws on and moves with the slash, and the bug only ever moves behind it.
 */
function Drawing() {
  const mask = `bug-off-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
        <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
        <path data-part="slash" d={SLASH} stroke="#000" strokeWidth={6} style={pivot("50% 50%")} />
      </mask>
      <g mask={`url(#${mask})`}>
        <g data-part="bug" style={pivot("50% 100%")}>
          <g data-part="roll" style={pivot("50% 50%")}>
            <path d="M6 11l2-2h8l2 2v4l-5 5h-2l-5-5Z" />
            <path d="M9.5 9l1-3h3l1 3Z" fill={slot.primary} />
            <path data-part="antenna" d="M13.5 6 16 3" style={pivot("0% 100%")} />
            {LEGS.map(({ group, d, origin }) => (
              <path key={d} data-part={group} d={d} style={pivot(origin)} />
            ))}
          </g>
        </g>
      </g>
      <path data-part="slash" d={SLASH} stroke={slot.accent} style={pivot("50% 50%")} />
    </>,
  )
}

/** 2 colors: bug (primary), slash (accent). */
export const BugOff = createAnimatedIcon({
  name: "bug-off",
  family: "bug",
  category: "development",
  keywords: ["bug fixed", "no bugs", "debugging off", "resolved issue", "pest control", "insect repellent", "patched"],
  slots: { primary: "bug", accent: "slash" },
  defaultVariant: "swat",
  variants: {
    // the slash strikes across again from the top-left like a swatter, and the bug is squashed flat, then pops up
    swat: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden while it's too short to read, so its cap never shows as a dot
          animate(
            "[data-part=slash]",
            { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.1, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.24, 0.26, 0.42, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=bug]",
            { scaleY: [1, 1.03, 0.45, 0.45, 1.05, 1], scaleX: [1, 1, 1.12, 1.12, 0.97, 1] },
            { duration: seconds, times: [0, 0.24, 0.42, 0.62, 0.86, 1], ease: ["linear", "easeIn", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
    // pinned under the slash, the bug scrabbles with all its legs and jerks about, but gets nowhere
    struggle: {
      duration: 1100,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=outer]", { rotate: [0, 24, -24, 24, -24, 24, 0] }, timing),
          animate("[data-part=middle]", { rotate: [0, -24, 24, -24, 24, -24, 0] }, timing),
          animate("[data-part=antenna]", { rotate: [0, 30, -15, 30, -15, 20, 0] }, timing),
          animate("[data-part=bug]", { rotate: [0, -6, 6, -6, 6, -3, 0] }, timing),
        ])
      },
    },
    // the bug keels over onto its back, legs twitching in the air, then rights itself
    "belly-up": {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=roll]",
            { scaleY: [1, -1, -1, 1] },
            { duration: seconds, times: [0, 0.25, 0.7, 1], ease: ["easeIn", "linear", "easeInOut"] },
          ),
          animate(
            "[data-part=outer]",
            { rotate: [0, 0, 28, 0, 28, 0, 0] },
            { duration: seconds, times: [0, 0.25, 0.35, 0.46, 0.56, 0.68, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=middle]",
            { rotate: [0, 0, -28, 0, -28, 0, 0] },
            { duration: seconds, times: [0, 0.25, 0.35, 0.46, 0.56, 0.68, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => <Drawing />,
})
