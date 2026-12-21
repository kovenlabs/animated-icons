"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, radial, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "soccer-ball": "kick" | "juggle" | "goal"
  }
}

const round = (n: number) => Math.round((12 + n) * 100) / 100

/** A ring of five points `r` from the ball's centre, the first at the top. */
const five = (r: number, offset = 0) => radial(5, r, -90 + offset).map(({ x, y }) => `${round(x)} ${round(y)}`)

/** The pentagon facing you, a seam running out of each corner, and the next dark patch it meets at the ball's edge. */
const PENTAGON = `M${five(4.5).join("L")}Z`
const [CORNERS, INNER, LEFT, RIGHT] = [five(4), five(7.4), five(10, -21), five(10, 21)]
const SEAMS = CORNERS.map((corner, i) => `M${corner}L${INNER[i]}`)
const PATCHES = INNER.map((inner, i) => `M${LEFT[i]}L${inner}L${RIGHT[i]}Z`)

/** 2 colors: ball, seams and edge patches (primary), pentagon (accent). */
export const SoccerBall = createAnimatedIcon({
  name: "soccer-ball",
  category: "sports",
  keywords: ["football", "soccer", "goal", "kick", "sport", "match", "world cup", "team"],
  slots: { primary: "ball + patches", accent: "pentagon" },
  defaultVariant: "kick",
  variants: {
    // booted from the left: it dents, rolls away out of the frame and comes rolling back in to a stop
    kick: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ball]",
            { x: [0, -1, 26, -26, 0], scaleX: [1, 0.8, 1.05, 1, 1], scaleY: [1, 1.12, 0.96, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.42, 0.421, 1], ease: ["easeOut", ease.in, snap, "easeOut"] },
          ),
          animate(
            "[data-part=turn]",
            { rotate: [0, 0, 360, 360, 720] },
            { duration: seconds, times: [0, 0.14, 0.42, 0.421, 1], ease: ["linear", ease.in, "linear", "easeOut"] },
          ),
        ]),
    },
    // kept up on a foot: two taps that flatten it underneath, each turning it a fifth, its own pose again
    juggle: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ball]",
            {
              y: [0, 0, -8, 0, -6, 0, 0],
              scaleY: [1, 0.84, 1.04, 0.82, 1.03, 0.9, 1],
              scaleX: [1, 1.1, 0.97, 1.12, 0.98, 1.06, 1],
            },
            {
              duration: seconds,
              times: [0, 0.1, 0.32, 0.52, 0.7, 0.87, 1],
              ease: ["easeOut", "easeOut", "easeIn", "easeOut", "easeIn", ease.overshoot],
            },
          ),
          animate(
            "[data-part=turn]",
            { rotate: [0, 0, 72, 144, 144, 0] },
            { duration: seconds, times: [0, 0.1, 0.52, 0.87, 0.999, 1], ease: ["linear", "linear", "linear", "linear", snap] },
          ),
        ]),
    },
    // struck at a distant goal: it shrinks away curling, thumps the net and flies back up to your feet
    goal: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=turn]",
            { scale: [1, 1.08, 0.3, 0.3, 1.06, 1], rotate: [0, -10, 300, 320, 720, 720] },
            { duration: seconds, times: [0, 0.12, 0.45, 0.55, 0.85, 1], ease: ["easeOut", "easeOut", "linear", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=ball]",
            { x: [0, 0, 4, 4, 0, 0], y: [0, 0, -4.5, -3, 0, 0] },
            { duration: seconds, times: [0, 0.12, 0.45, 0.55, 0.85, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="ball" style={pivot("50% 100%")}>
      <g data-part="turn" style={pivot("50% 50%")}>
        {SEAMS.map((d) => (
          <path key={d} d={d} />
        ))}
        <g fill={slot.primary}>
          {PATCHES.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {/* a ball is round, so it gets a true circle */}
        <circle cx="12" cy="12" r="10" />
        <path d={PENTAGON} fill={slot.accent} stroke="none" />
      </g>
    </g>
  ),
})
