"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    spider: "drop" | "swing" | "crawl"
  }
}

/** Four kinked legs a side, each pivoting where it meets the body. */
const LEGS = [
  { part: "leg-l1", d: "M10 12 6 10V6", origin: "100% 100%" },
  { part: "leg-l2", d: "M9 13.5 5 13l-3-2", origin: "100% 100%" },
  { part: "leg-l3", d: "M9 15.5H5l-3 2", origin: "100% 0%" },
  { part: "leg-l4", d: "M10 17l-3 2v3", origin: "100% 0%" },
  { part: "leg-r1", d: "M14 12l4-2V6", origin: "0% 100%" },
  { part: "leg-r2", d: "M15 13.5l4-.5 3-2", origin: "0% 100%" },
  { part: "leg-r3", d: "M15 15.5h4l3 2", origin: "0% 0%" },
  { part: "leg-r4", d: "M14 17l3 2v3", origin: "0% 0%" },
] as const

const LEFT = "[data-part^=leg-l]"
const RIGHT = "[data-part^=leg-r]"

/** The thread runs from (12, 2) to the body at (12, 10): 8 long, so it follows the body down as 1 + y / 8. */
const thread = (y: number[]) => y.map((v) => 1 + v / 8)

/** 2 colors: body and thread (primary), legs (accent). */
export const Spider = createAnimatedIcon({
  name: "spider",
  category: "animals",
  keywords: ["web", "arachnid", "halloween", "crawler", "spooky", "tarantula", "creepy", "bug"],
  slots: { primary: "body + thread", accent: "legs" },
  defaultVariant: "drop",
  variants: {
    // it hauls itself up its thread, legs gathered in, lets go, and drops to bounce on the end of it with
    // its legs flung up
    drop: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const y = [0, -2, -1.5, -4, -4, 2, -1.5, 1, 0]
        const drop = {
          duration: seconds,
          times: [0, 0.14, 0.2, 0.34, 0.42, 0.58, 0.72, 0.86, 1],
          ease: ["easeInOut", "easeInOut", "easeInOut", "linear", "easeIn", "easeOut", "easeInOut", "easeInOut"] as const,
        }
        const timing = { ...drop, ease: [...drop.ease] }
        const legs = [0, 10, 4, 14, 14, -14, 8, -4, 0]
        return Promise.all([
          animate("[data-part=spider]", { y }, timing),
          animate("[data-part=thread]", { scaleY: thread(y) }, timing),
          animate(LEFT, { rotate: legs.map((v) => -v), scaleX: [1, 0.9, 1, 0.8, 0.8, 1, 1, 1, 1] }, timing),
          animate(RIGHT, { rotate: legs, scaleX: [1, 0.9, 1, 0.8, 0.8, 1, 1, 1, 1] }, timing),
        ])
      },
    },
    // it swings on its thread like a pendulum, the legs streaming behind each swing
    swing: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=swing]", { rotate: [0, 9, -9, 6, -3, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate(
            `${LEFT}, ${RIGHT}`,
            { rotate: [0, -9, 9, -6, 3, 0] },
            { duration: seconds * 0.94, delay: seconds * 0.06, ease: "easeInOut" },
          ),
        ]),
    },
    // the legs crawl: alternate legs on each side reach and pull in turn, the body rocking between them
    crawl: {
      duration: 1100,
      run: ({ animate, seconds }) => {
        const steps = { duration: seconds, ease: "easeInOut" as const }
        const reach = { rotate: [0, 11, -11, 11, -11, 11, 0] }
        const pull = { rotate: [0, -11, 11, -11, 11, -11, 0] }
        return Promise.all([
          animate("[data-part=leg-l1], [data-part=leg-l3], [data-part=leg-r2], [data-part=leg-r4]", reach, steps),
          animate("[data-part=leg-l2], [data-part=leg-l4], [data-part=leg-r1], [data-part=leg-r3]", pull, steps),
          animate("[data-part=body]", { scale: [1, 1.15, 0.95, 1.15, 0.95, 1.1, 1] }, steps),
        ])
      },
    },
  },
  render: () => (
    // hangs from the top of the thread
    <g data-part="swing" style={pivot("50% 0%")}>
      <path data-part="thread" d="M12 2v8" style={pivot("50% 0%")} />
      <g data-part="spider">
        <g stroke={slot.accent}>
          {LEGS.map(({ part, d, origin }) => (
            <path key={part} data-part={part} d={d} style={pivot(origin)} />
          ))}
        </g>
        {/* the body is round, so a true circle */}
        <circle data-part="body" cx="12" cy="14" r="3" fill={slot.primary} style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
