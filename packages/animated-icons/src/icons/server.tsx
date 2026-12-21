"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    server: "blink" | "slide" | "boot"
  }
}

/**
 * One rack unit, its top edge at `y`: a 7-tall case, two status lights and a drive bay. A plain
 * function, not a component, so the drawing's corner shaping reaches inside it.
 */
function unit(y: number, part: string) {
  return (
    <g data-part={part} style={pivot("50% 50%")}>
      <path d={`M2 ${y}h20v7H2Z`} />
      <path data-part={`${part}-bay`} d={`M14 ${y + 3.5}h4`} stroke={slot.secondary} style={pivot("100% 50%")} />
      <g fill={slot.accent} stroke="none">
        <rect data-part={`${part}-light`} x="5" y={y + 2.5} width="2" height="2" style={pivot("50% 50%")} />
        <rect data-part={`${part}-light`} x="9" y={y + 2.5} width="2" height="2" style={pivot("50% 50%")} />
      </g>
    </g>
  )
}

/** 3 colors: rack units (primary), drive bays (secondary), status lights (accent). */
export const Server = createAnimatedIcon({
  name: "server",
  category: "development",
  keywords: ["rack", "hosting", "backend", "data center", "database", "infrastructure", "cloud server"],
  slots: { primary: "rack units", secondary: "drive bays", accent: "status lights" },
  defaultVariant: "blink",
  variants: {
    // the status lights blink with traffic and flare as they come back on, the drive bays jumping like
    // activity meters under the load; the two units answer each other
    blink: {
      duration: 1000,
      run: ({ animate, seconds }) => {
        const blink = { opacity: [1, 0, 1, 0, 1], scale: [1, 0.4, 1.5, 0.4, 1] }
        const load = { scaleX: [1, 0.2, 1, 0.4, 1] }
        const timing = { duration: seconds * 0.7, times: [0, 0.2, 0.45, 0.7, 1], ease: "easeInOut" as const }
        const reply = { ...timing, delay: seconds * 0.3 }
        return Promise.all([
          animate("[data-part=top-light]", blink, timing),
          animate("[data-part=top-bay]", load, timing),
          animate("[data-part=bottom-light]", blink, reply),
          animate("[data-part=bottom-bay]", load, reply),
        ])
      },
    },
    // the top unit is pulled up out of the rack and slid back down into its slot
    slide: {
      duration: 900,
      clip: true,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=top]",
          { y: [0, -11, -11, 0] },
          { duration: seconds, times: [0, 0.35, 0.5, 1], ease: ["easeIn", "linear", "easeOut"] },
        ),
    },
    // the rack goes down and boots: both units collapse to a line, then snap open one after the other and
    // their lights come on
    boot: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all(
          ["bottom", "top"].map((part, i) => {
            const on = 0.35 + i * 0.2
            return Promise.all([
              animate(
                `[data-part=${part}]`,
                { scaleY: [1, 0.15, 0.15, 1.15, 1, 1], scaleX: [1, 0.9, 0.9, 1, 1, 1] },
                {
                  duration: seconds,
                  times: [0, 0.18, on, on + 0.15, on + 0.25, 1],
                  ease: ["easeIn", "linear", ease.out, "easeInOut", "linear"],
                },
              ),
              animate(
                `[data-part=${part}-light]`,
                { scale: [1, 0, 0, 1.5, 1] },
                { duration: seconds, times: [0, 0.18, on + 0.12, on + 0.25, on + 0.4], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
              ),
              animate(
                `[data-part=${part}-bay]`,
                { scaleX: [1, 0, 0, 1] },
                { duration: seconds, times: [0, 0.18, on + 0.12, on + 0.4], ease: ["easeIn", "linear", ease.out] },
              ),
            ])
          }),
        ),
    },
  },
  render: () => (
    <>
      {unit(3, "top")}
      {unit(14, "bottom")}
    </>
  ),
})
