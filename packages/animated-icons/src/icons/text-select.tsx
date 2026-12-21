"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "text-select": "drag" | "march" | "lift"
  }
}

/**
 * The selection marquee, clockwise from the top left: four corners and a dash midway along each side.
 * `dx`/`dy` say how much of a drag of the bottom right corner each piece follows.
 */
const MARQUEE = [
  { part: "corner-tl", d: "M3 7V3h4", dx: 0, dy: 0 },
  { part: "dash-t", d: "M11 3h2", dx: 0.5, dy: 0 },
  { part: "corner-tr", d: "M17 3h4v4", dx: 1, dy: 0 },
  { part: "dash-r", d: "M21 11v2", dx: 1, dy: 0.5 },
  { part: "corner-br", d: "M21 17v4h-4", dx: 1, dy: 1 },
  { part: "dash-b", d: "M13 21h-2", dx: 0.5, dy: 1 },
  { part: "corner-bl", d: "M7 21H3v-4", dx: 0, dy: 1 },
  { part: "dash-l", d: "M3 13v-2", dx: 0, dy: 0.5 },
] as const

/** How far the marquee closes up: its corners stop 2 short of each other. */
const DRAG = 7

/** 2 colors: selection marquee (primary), selected text (accent). */
export const TextSelect = createAnimatedIcon({
  name: "text-select",
  family: "text",
  category: "text",
  keywords: ["select text", "text selection", "select all", "marquee", "highlight", "copy", "dashed", "text box"],
  slots: { primary: "marquee", accent: "selected text" },
  defaultVariant: "drag",
  variants: {
    // the marquee closes up into its corner, then is dragged open across the text, which lights up inside
    drag: {
      duration: 1300,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...MARQUEE.filter(({ dx, dy }) => dx || dy).map(({ part, dx, dy }) =>
            animate(
              `[data-part=${part}]`,
              { x: [0, -DRAG * dx, -DRAG * dx, 0.8 * dx, 0], y: [0, -DRAG * dy, -DRAG * dy, 0.8 * dy, 0] },
              {
                duration: seconds,
                times: [0, 0.26, 0.38, 0.72, 1],
                ease: ["easeInOut", "linear", "easeInOut", "easeInOut"],
              },
            ),
          ),
          // the side dashes have no room while the marquee is small
          animate(
            "[data-part^=dash]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.56, 0.68, 1], ease: "linear" },
          ),
          ...[0, 1].map((i) =>
            animate(
              `[data-line="${i}"]`,
              { scaleX: [1, 0, 0, 1.08, 1], opacity: [1, 0, 1, 1, 1] },
              {
                duration: seconds,
                times: [0, 0.14, 0.52 + i * 0.1, 0.78 + i * 0.08, 1],
                ease: ["easeIn", "linear", ease.out, "easeInOut"],
              },
            ),
          ),
        ]),
    },
    // marching ants: a wave runs clockwise round the marquee, each piece ducking out and popping back,
    // twice over
    march: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-ant]",
            { opacity: [1, 0, 1, 1, 0, 1], scale: [1, 0.6, 1.1, 1, 0.6, 1] },
            {
              duration: seconds * 0.6,
              times: [0, 0.18, 0.4, 0.6, 0.78, 1],
              ease: "easeInOut",
              delay: stagger((seconds * 0.4) / 7),
            },
          ),
          animate(
            "[data-part=text]",
            { scale: [1, 0.9, 1.06, 1] },
            { duration: seconds, times: [0, 0.3, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the selected text is picked up: it rises toward you while the marquee drops back behind it, hangs,
    // and is set down with a bounce
    lift: {
      duration: 1050,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=text]",
            { scale: [1, 1.35, 1.35, 0.92, 1], y: [0, -1.5, -1.5, 0, 0], rotate: [0, -6, -6, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.32, 0.5, 0.74, 1],
              ease: [ease.out, "linear", "easeIn", ease.overshoot],
            },
          ),
          animate(
            "[data-part=marquee]",
            { scale: [1, 0.88, 0.88, 1.05, 1], opacity: [1, 0.45, 0.45, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.32, 0.5, 0.78, 1],
              ease: [ease.out, "linear", "easeInOut", "easeInOut"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="marquee" style={pivot("50% 50%")}>
        {MARQUEE.map(({ part, d }) => (
          <path key={part} data-part={part} data-ant="" d={d} style={pivot("50% 50%")} />
        ))}
      </g>
      <g data-part="text" stroke={slot.accent} style={pivot("50% 50%")}>
        <path data-line="0" d="M8 9.5h8" style={pivot("0% 50%")} />
        <path data-line="1" d="M8 14.5h5" style={pivot("0% 50%")} />
      </g>
    </>
  ),
})
