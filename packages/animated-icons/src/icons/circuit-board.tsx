"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "circuit-board": "signal" | "assemble" | "flip"
  }
}

/** Two traces, each running from the board's edge into a pad; half a turn maps one onto the other. */
const TRACES = [
  // the lit copy starts inside the frame, and runs the way the signal does: in at the top, out at the bottom
  { part: "1", d: "M16 3v4l-2 2h-3", lit: "M16 5v2l-2 2h-3" },
  { part: "2", d: "M8 21v-4l2-2h3", lit: "M13 15h-3l-2 2v2" },
] as const

/** 2 colors: board and traces (primary), solder pads and current (accent). */
export const CircuitBoard = createAnimatedIcon({
  name: "circuit-board",
  category: "development",
  keywords: ["pcb", "electronics", "hardware", "motherboard", "chip", "circuit", "embedded", "iot"],
  slots: { primary: "board + traces", accent: "pads + current" },
  defaultVariant: "signal",
  variants: {
    // a current runs in along the top trace and jolts its pad, hops to the second one and runs out along
    // the bottom trace
    signal: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...[0, 0.46].map((start, i) => {
            const timing = { duration: seconds * 0.54, delay: seconds * start }
            return Promise.all([
              animate(`[data-part=lit-${i + 1}]`, { pathLength: [0, 1, 1] }, { ...timing, times: [0, 0.55, 1], ease: "easeInOut" }),
              animate(`[data-part=lit-${i + 1}]`, { opacity: [0, 1, 1, 0] }, { ...timing, times: [0, 0.06, 0.65, 1], ease: "linear" }),
            ])
          }),
          ...[0.26, 0.4].map((start, i) =>
            animate(
              `[data-part=pad-${i + 1}]`,
              { scale: [1, 1.4, 0.85, 1] },
              { duration: seconds * 0.4, delay: seconds * start, times: [0, 0.3, 0.65, 1], ease: "easeInOut" },
            ),
          ),
        ]),
    },
    // soldered together: the pads drop onto the board one after the other, each landing knocking it back,
    // and the traces draw out from them to the edges
    assemble: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=pad-1]",
            { scale: [2.2, 0.8, 1, 1], opacity: [0, 1, 1, 1] },
            { duration: seconds, times: [0, 0.22, 0.32, 1], ease: ["easeIn", "easeOut", "linear"] },
          ),
          animate(
            "[data-part=pad-2]",
            { scale: [2.2, 2.2, 0.8, 1, 1], opacity: [0, 0, 1, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.42, 0.52, 1], ease: ["linear", "easeIn", "easeOut", "linear"] },
          ),
          animate(
            "[data-part=board]",
            { scale: [1, 1, 0.92, 1, 0.92, 1.02, 1] },
            { duration: seconds, times: [0, 0.2, 0.26, 0.38, 0.46, 0.62, 0.8], ease: "easeOut" },
          ),
          ...TRACES.map(({ part }, i) => {
            const start = 0.36 + i * 0.16
            return Promise.all([
              animate(
                `[data-part=trace-${part}]`,
                { pathLength: [0, 0, 1, 1], pathOffset: [1, 1, 0, 0] },
                { duration: seconds, times: [0, start, start + 0.4, 1], ease: ease.out },
              ),
              animate(
                `[data-part=trace-${part}]`,
                { opacity: [0, 0, 1, 1] },
                { duration: seconds, times: [0, start, start + 0.03, 1], ease: "linear" },
              ),
            ])
          }),
        ]),
    },
    // the board turns a full revolution in perspective, swelling toward you as it goes edge-on
    flip: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=turn]",
            { scaleX: [1, 0, -1, 0, 1], skewY: [0, 9, 0, -9, 0] },
            { duration: seconds * 0.85, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=board]",
            { scale: [1, 0.88, 0.88, 1.05, 1] },
            { duration: seconds, times: [0, 0.25, 0.6, 0.86, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="board" style={pivot("50% 50%")}>
      <g data-part="turn" style={pivot("50% 50%")}>
        <path d="M3 3h18v18H3Z" />
        {TRACES.map(({ part, d }) => (
          <path key={part} data-part={`trace-${part}`} d={d} />
        ))}
        <g stroke={slot.accent}>
          {TRACES.map(({ part, lit }) => (
            <path key={part} data-part={`lit-${part}`} d={lit} style={flash()} />
          ))}
          {/* the pads are round, so they are true circles */}
          <circle data-part="pad-1" cx="9" cy="9" r="2" style={pivot("50% 50%")} />
          <circle data-part="pad-2" cx="15" cy="15" r="2" style={pivot("50% 50%")} />
        </g>
      </g>
    </g>
  ),
})
