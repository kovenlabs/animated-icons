"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "list-ordered": "count" | "flip" | "race"
  }
}

/** Item lines, exactly `list-todo`'s, 2 clear of the numerals on their left. */
const LINES = [
  { part: "line-0", d: "M13 6h8" },
  { part: "line-1", d: "M13 12h8" },
  { part: "line-2", d: "M13 18h8" },
] as const

/** A 1 and a 2, both 7 tall: with 6 between the rows, a 3 has no room to be read. */
const NUMERALS = [
  { part: "one", d: "M4 4.5L6 3v7M4 10h4" },
  { part: "two", d: "M3.5 16v-1l1-1H7l1 1v1.5L3.5 21H8" },
] as const

/** 2 colors: lines (primary), numerals (accent). */
export const ListOrdered = createAnimatedIcon({
  name: "list-ordered",
  family: "list",
  category: "layout",
  keywords: ["ordered list", "numbered list", "numbers", "steps", "ranking", "sequence", "ol", "items"],
  slots: { primary: "lines", accent: "numerals" },
  defaultVariant: "count",
  variants: {
    // counts off from the top: one, two; each numeral drops away and pops in big as its lines shoot out
    count: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=numeral]",
            { scale: [1, 0, 0, 1.3, 1], rotate: [0, 0, -20, 6, 0] },
            {
              duration: seconds * 0.7,
              times: [0, 0.2, 0.3, 0.65, 1],
              ease: ["easeIn", "linear", ease.out, "easeInOut"],
              delay: stagger(seconds * 0.3),
            },
          ),
          animate(
            "[data-part^=line]",
            { scaleX: [1, 0.2, 0.2, 1.06, 1] },
            {
              duration: seconds * 0.7,
              times: [0, 0.2, 0.35, 0.7, 1],
              ease: ["easeInOut", "linear", ease.out, "easeInOut"],
              delay: stagger(seconds * 0.15),
            },
          ),
        ]),
    },
    // a departure board: the rows flap over in 3D from the top down, each numeral with its line
    flip: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=numeral]",
            { scaleY: [1, 0, -1, 0, 1.12, 1], skewX: [0, -14, 0, 14, 0, 0] },
            {
              duration: seconds * 0.7,
              times: [0, 0.2, 0.36, 0.52, 0.76, 1],
              ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeInOut"],
              delay: stagger(seconds * 0.3),
            },
          ),
          animate(
            "[data-part^=line]",
            { rotate: [0, -10, 8, 0], scaleX: [1, 0.82, 0.92, 1] },
            {
              duration: seconds * 0.6,
              times: [0, 0.3, 0.65, 1],
              ease: "easeInOut",
              delay: stagger(seconds * 0.15),
            },
          ),
        ]),
    },
    // the lines race each other like a bar chart; first place wins and the 1 jumps for it
    race: {
      duration: 1250,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=line-0]",
            { scaleX: [1, 0.15, 0.4, 0.55, 1.08, 1] },
            { duration: seconds, times: [0, 0.18, 0.34, 0.48, 0.66, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=line-1]",
            { scaleX: [1, 0.15, 0.6, 0.7, 0.7, 1] },
            { duration: seconds, times: [0, 0.18, 0.34, 0.5, 0.72, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=line-2]",
            { scaleX: [1, 0.15, 0.25, 0.5, 0.5, 1] },
            { duration: seconds, times: [0, 0.18, 0.34, 0.52, 0.78, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-numeral=one]",
            { y: [0, 0, 0.5, -1.5, 0, 0], scaleY: [1, 1, 0.8, 1.1, 0.88, 1], scaleX: [1, 1, 1.12, 0.96, 1.08, 1] },
            {
              duration: seconds,
              times: [0, 0.46, 0.56, 0.7, 0.84, 1],
              ease: ["linear", "easeOut", "easeOut", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-numeral=two]",
            { rotate: [0, 0, -14, 0] },
            { duration: seconds, times: [0, 0.5, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {NUMERALS.map(({ part, d }) => (
        <path key={part} data-part="numeral" data-numeral={part} d={d} stroke={slot.accent} style={pivot("50% 50%")} />
      ))}
      {LINES.map(({ part, d }) => (
        <path key={part} data-part={part} d={d} style={pivot("0% 50%")} />
      ))}
    </>
  ),
})
