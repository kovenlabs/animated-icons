"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    baseball: "pitch" | "homer" | "curve"
  }
}

const round = (n: number) => Math.round(n * 100) / 100

/** The left seam is an arc of radius 10 about (-2.14, 12); four stitches cross it, leaning into the ball. */
const SEAM = "M4.93 4.93a10 10 0 0 1 0 14.14"
const STITCHES = [-34, -12, 12, 34].map((deg) => {
  const a = (deg * Math.PI) / 180
  const at = (r: number) => ({ x: round(-2.14 + Math.cos(a) * r), y: round(12 + Math.sin(a) * r) })
  return { from: at(10), to: at(12.8) }
})

/** One side's seam and stitches, or its mirror image. */
const side = (flip: boolean) => {
  const x = (n: number) => (flip ? round(24 - n) : n)
  return [
    flip ? "M19.07 4.93a10 10 0 0 0 0 14.14" : SEAM,
    ...STITCHES.map(({ from, to }) => `M${x(from.x)} ${from.y}L${x(to.x)} ${to.y}`),
  ].join("")
}
const SEAMS = [side(false), side(true)]

/** 2 colors: ball (primary), stitched seams (accent). */
export const Baseball = createAnimatedIcon({
  name: "baseball",
  category: "sports",
  keywords: ["ball", "mlb", "softball", "pitch", "bat", "home run", "sport", "league"],
  slots: { primary: "ball", accent: "stitches" },
  defaultVariant: "pitch",
  variants: {
    // a fastball from the mound: far away and tiny, it rushes at you spinning and slaps into the glove
    pitch: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=turn]",
          { scale: [1, 0.25, 0.32, 1.12, 0.94, 1], rotate: [0, 180, 220, 720, 720, 720] },
          {
            duration: seconds,
            times: [0, 0.28, 0.4, 0.72, 0.85, 1],
            ease: ["easeInOut", "linear", ease.in, "easeOut", "easeInOut"],
          },
        ),
    },
    // cracked by the bat: it caves in, rockets off over the fence, then drops back in and settles
    homer: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ball]",
            {
              x: [0, -1.5, 26, 0, 0, 0, 0],
              y: [0, 1.5, -26, -26, 0, -3, 0],
              scaleX: [1, 0.78, 1.1, 1, 1.12, 0.98, 1],
              scaleY: [1, 1.1, 0.95, 1.06, 0.82, 1.03, 1],
            },
            {
              duration: seconds,
              times: [0, 0.16, 0.42, 0.421, 0.72, 0.86, 1],
              ease: ["easeOut", "easeIn", snap, "easeIn", "easeOut", "easeIn"],
            },
          ),
          animate("[data-part=turn]", { rotate: [0, 0, 360] }, { duration: seconds * 0.72, times: [0, 0.2, 1], ease: "linear" }),
        ]),
    },
    // a curveball: it swerves out left and up, then breaks down to the right, rolling half over each way
    curve: {
      clip: true,
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ball]",
            { x: [0, -5, 5, 0], y: [0, -3, 3, 0] },
            { duration: seconds, times: [0, 0.32, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=turn]",
            { rotate: [0, -90, 90, 0], scale: [1, 0.8, 1.05, 1] },
            { duration: seconds, times: [0, 0.32, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="ball" style={pivot("50% 100%")}>
      <g data-part="turn" style={pivot("50% 50%")}>
        <g stroke={slot.accent}>
          {SEAMS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {/* a ball is round, so it gets a true circle */}
        <circle cx="12" cy="12" r="10" />
      </g>
    </g>
  ),
})
