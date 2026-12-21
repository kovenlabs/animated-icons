"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    helicopter: "takeoff" | "hover" | "flyby"
  }
}

/** A rotor seen edge-on spins as a flip through zero width: `turns` half-turns, an even number to end as it began. */
const spin = (turns: number) => Array.from({ length: turns + 1 }, (_, i) => (i % 2 === 0 ? 1 : -1))

/** 2 colors: airframe (primary), rotors (accent). */
export const Helicopter = createAnimatedIcon({
  name: "helicopter",
  category: "transport",
  keywords: ["chopper", "aircraft", "rotor", "flight", "aviation", "rescue", "fly", "heli"],
  slots: { primary: "airframe", accent: "rotors" },
  defaultVariant: "takeoff",
  variants: {
    // the rotors spin up, it sinks on its skids, climbs away tail-high, shrinking, and sets down again
    takeoff: {
      clip: true,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=rotor]", { scaleX: spin(12) }, { duration: seconds, ease: "linear" }),
          animate("[data-part=tail-rotor]", { scaleY: spin(12) }, { duration: seconds, ease: "linear" }),
          animate(
            "[data-part=helicopter]",
            { y: [0, 0.6, -4, -3, 0, 0], rotate: [0, 0, 10, 4, 0, 0], scale: [1, 0.96, 0.8, 0.82, 0.98, 1] },
            { duration: seconds, times: [0, 0.2, 0.48, 0.65, 0.88, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // holding position in the air: it bobs and rocks nose-down, nose-up under the whirling rotor
    hover: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=rotor]", { scaleX: spin(14) }, { duration: seconds, ease: "linear" }),
          animate("[data-part=tail-rotor]", { scaleY: spin(14) }, { duration: seconds, ease: "linear" }),
          animate(
            "[data-part=helicopter]",
            { y: [0, -1.5, 1.5, -1.5, 0], rotate: [0, -9, 8, -6, 0], scale: [1, 0.86, 0.86, 0.86, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // tips its nose down and charges out of the frame, then sweeps in from behind and flares to a stop
    flyby: {
      clip: true,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=rotor]", { scaleX: spin(14) }, { duration: seconds, ease: "linear" }),
          animate("[data-part=tail-rotor]", { scaleY: spin(14) }, { duration: seconds, ease: "linear" }),
          animate(
            "[data-part=helicopter]",
            { x: [0, -1, 27, -27, 0, 0], y: [0, -2, -4, -4, -1.5, 0], rotate: [0, 12, 14, 8, -10, 0] },
            {
              duration: seconds,
              times: [0, 0.18, 0.45, 0.451, 0.82, 1],
              ease: ["easeOut", ease.in, snap, "easeOut", "easeInOut"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="helicopter" style={pivot("50% 60%")}>
      {/* mast, a raked cabin with its windscreen, the tail boom, and two struts onto a skid */}
      <path d="M13 3v4" />
      <path d="M10 7h5.5l6 6v4H10.5L7 13.5V10Z" />
      <path d="M15 7v6h6.5" />
      <path d="M7 11.5H2.5" />
      <path d="M12 17v4M18 17v4M8 21h13" />
      <g stroke={slot.accent}>
        <path data-part="rotor" d="M5 3h16" style={pivot("50% 50%")} />
        <path data-part="tail-rotor" d="M2.5 8.5v6" style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
