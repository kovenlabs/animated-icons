"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    corn: "pop" | "shuck" | "twirl"
  }
}

/** Kernels bursting off the cob as popcorn, all away from the husk: where each starts and where it flies. */
const POPS = [
  { x: 14, y: 7, to: { x: [0, -4, -6], y: [0, -5, -4] } },
  { x: 18, y: 5, to: { x: [0, 1, 2], y: [0, -4, -4] } },
  { x: 18, y: 11, to: { x: [0, 4, 4], y: [0, 3, 7] } },
  { x: 12, y: 8, to: { x: [0, -4, -7], y: [0, -4, -5] } },
  { x: 17, y: 13, to: { x: [0, 4, 5], y: [0, 2, 4] } },
]

/** Two turns of the cob, each a slide and an unseen snap back. */
const turns = { times: [0, 0.499, 0.5, 0.999, 1], ease: ["easeIn", snap, "easeOut", snap] as Easing[] }

/** 2 colors: cob (primary), husk and popcorn (accent). */
export const Corn = createAnimatedIcon({
  name: "corn",
  category: "food",
  keywords: ["maize", "cob", "sweetcorn", "vegetable", "popcorn", "harvest", "farm", "food"],
  slots: { primary: "cob", accent: "husk" },
  defaultVariant: "pop",
  variants: {
    // over the fire: the cob shudders as it heats, then its kernels go off one after another as popcorn, each
    // with a kick
    pop: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=corn]",
            { x: [0, -0.7, 0.7, -0.7, 0.7, -0.7, 0.7, -0.7, 0.7, -0.4, 0], y: [0, 0.5, -0.5, 0.5, -0.8, 0.6, -0.8, 0.6, -0.5, 0.2, 0] },
            { duration: seconds, ease: "linear" },
          ),
          animate(
            "[data-part=cob]",
            { scale: [1, 1.04, 1.02, 1.09, 0.99, 1.08, 0.99, 1.06, 1] },
            { duration: seconds, times: [0, 0.2, 0.28, 0.36, 0.46, 0.54, 0.64, 0.72, 1], ease: "easeInOut" },
          ),
          ...POPS.map(({ to }, i) =>
            animate(
              `[data-part=popcorn]:nth-of-type(${i + 1})`,
              { ...to, opacity: [0, 1, 1, 0], scale: [0.3, 1.25, 1], rotate: [0, 120, 200] },
              {
                duration: seconds * 0.38,
                delay: seconds * (0.24 + i * 0.08),
                ease: "easeOut",
                // unseen until it is clear of the cob
                opacity: { duration: seconds * 0.38, delay: seconds * (0.24 + i * 0.08), times: [0, 0.3, 0.75, 1] },
              },
            ),
          ),
        ]),
    },
    // shucked: the leaves of the husk are pulled wide open, the cob slides up out of them, then they close
    // round it again
    shuck: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const beat = {
          duration: seconds,
          times: [0, 0.12, 0.36, 0.56, 0.8, 1],
          ease: ["easeInOut", ease.out, "linear", "easeInOut", ease.overshoot] as Easing[],
        }
        return Promise.all([
          animate("[data-part=leaf-l]", { rotate: [0, 4, -17, -17, 4, 0] }, beat),
          animate("[data-part=leaf-r]", { rotate: [0, -4, 17, 17, -4, 0] }, beat),
          animate("[data-part=cob]", { y: [0, 0.6, -1.6, -1.6, 0.5, 0], scaleY: [1, 0.94, 1.04, 1, 0.96, 1] }, beat),
        ])
      },
    },
    // turned on the grill: the rows of kernels run round the cob and off its edge while new ones come up behind
    twirl: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=row]",
            { x: [0, 4.5, 0, 4.5, 0], scaleY: [1, 0.6, 1, 0.6, 1], opacity: [1, 0.2, 1, 0.2, 1] },
            { duration: seconds, ...turns },
          ),
          animate(
            "[data-part=incoming]",
            { x: [-4.5, 0, -4.5, 0, -4.5], scaleY: [0.6, 1, 0.6, 1, 0.6], opacity: [0, 1, 0, 1, 0] },
            { duration: seconds, ...turns },
          ),
          animate(
            "[data-part=husk]",
            { scaleX: [1, 0.55, 1, 0.55, 1.05, 1] },
            { duration: seconds, times: [0, 0.22, 0.45, 0.68, 0.9, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* drawn upright, turned 45°, so every move runs along or across the cob */}
      <g data-part="corn">
        <g transform="rotate(45 12 12)">
          <g data-part="cob" style={pivot("50% 100%")}>
            <path d="M10 16l-3-3V5l2-4 3-1.5L15 1l2 4v8l-3 3" />
            {/* the kernels: one row up the front of the cob and two rings round it */}
            <path d="M7.5 5h9M7.5 9.5h9" />
            <path data-part="row" d="M12 .5V15" style={pivot("50% 50%")} />
            <path data-part="incoming" d="M12 .5V15" style={flash()} />
          </g>
          {/* two leaves of husk, overlapping down the middle, each hinged at the stalk */}
          <g data-part="husk" fill={slot.accent} stroke="none" style={pivot("50% 100%")}>
            <path data-part="leaf-l" d="M13 25h-1.5L7 22.5 3 17l-.5-7L8 13.5l5 6.25Z" style={pivot("91% 100%")} />
            <path data-part="leaf-r" d="M11 25h1.5l4.5-2.5L21 17l.5-7L16 13.5l-5 6.25Z" style={pivot("9% 100%")} />
          </g>
        </g>
      </g>
      <g fill={slot.accent} stroke="none">
        {POPS.map(({ x, y }) => (
          <path key={`${x}-${y}`} data-part="popcorn" d={`M${x} ${y - 2}l2 1v2l-2 1-2-1v-2Z`} style={flash()} />
        ))}
      </g>
    </>
  ),
})
