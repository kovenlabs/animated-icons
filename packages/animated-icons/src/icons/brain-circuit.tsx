"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "brain-circuit": "compute" | "learn" | "unfold"
  }
}

/** The folds of the brain's left hemisphere, as in `brain`. */
const FOLDS = ["M2 12h4l2 2v2", "M8 3v4"]

/** The right hemisphere as a circuit: three traces leaving the seam, each ending in a node. */
const TRACES = [
  { d: "M12 8h3l3-3h2", y: 5 },
  { d: "M12 12h8", y: 12 },
  { d: "M12 16h3l3 3h2", y: 19 },
]

/** 2 colors: hemisphere (primary), circuit traces and nodes (accent). */
export const BrainCircuit = createAnimatedIcon({
  name: "brain-circuit",
  family: "brain",
  category: "development",
  keywords: ["artificial intelligence", "ai", "machine learning", "neural network", "deep learning", "model", "llm", "reasoning"],
  slots: { primary: "hemisphere", accent: "circuit" },
  defaultVariant: "compute",
  variants: {
    // the hemisphere swells and fires: the traces shoot out of it one after another, each lighting its
    // node with a pop as it lands
    compute: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=half]",
            { scale: [1, 0.88, 1.06, 1, 1] },
            { duration: seconds, times: [0, 0.15, 0.3, 0.5, 1], ease: "easeInOut" },
          ),
          ...TRACES.map((_, i) => {
            const start = 0.16 + i * 0.14
            return Promise.all([
              animate(
                `[data-part=trace-${i + 1}]`,
                { pathLength: [0, 0, 1, 1] },
                { duration: seconds, times: [0, start, start + 0.26, 1], ease: "easeOut" },
              ),
              animate(
                `[data-part=trace-${i + 1}]`,
                { opacity: [0, 0, 1, 1] },
                { duration: seconds, times: [0, start, start + 0.03, 1], ease: "linear" },
              ),
              animate(
                `[data-part=node-${i + 1}]`,
                { scale: [0, 0, 1.5, 1, 1] },
                { duration: seconds, times: [0, start + 0.16, start + 0.3, start + 0.46, 1], ease: "easeOut" },
              ),
            ])
          }),
        ]),
    },
    // the other way round: the nodes ping in turn, what they sense runs in and redraws the folds, and the
    // hemisphere grows with it
    learn: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part^=node]",
            { scale: [1, 0.4, 1.4, 1] },
            { duration: seconds * 0.4, delay: stagger(seconds * 0.09), times: [0, 0.3, 0.65, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=fold]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.25, 0.32, 0.45, 0.48, 1], ease: "linear" },
          ),
          animate(
            "[data-part=fold]",
            { pathLength: [1, 1, 0, 0, 1, 1], pathOffset: [0, 0, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.33, 0.34, 0.4, 0.8, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=half]",
            { scale: [1, 1, 0.9, 1.06, 1] },
            { duration: seconds, times: [0, 0.25, 0.45, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the circuit folds away behind the hemisphere like a hinged door, then swings back open and overshoots
    unfold: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=circuit]",
            { scaleX: [1, 0, 0, 1.1, 0.95, 1], skewY: [0, 18, -18, 3, 0, 0] },
            { duration: seconds, times: [0, 0.32, 0.42, 0.7, 0.85, 1], ease: ["easeIn", "linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=half]",
            { scaleX: [1, 0.86, 0.86, 1.02, 1], skewY: [0, -6, 6, 0, 0] },
            { duration: seconds, times: [0, 0.32, 0.42, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="circuit" style={pivot("0% 50%")}>
        <g stroke={slot.accent}>
          {TRACES.map(({ d }, i) => (
            <path key={d} data-part={`trace-${i + 1}`} d={d} />
          ))}
        </g>
        {/* nodes are round, so they are true circles */}
        <g fill={slot.accent} stroke="none">
          {TRACES.map(({ y }, i) => (
            <circle key={y} data-part={`node-${i + 1}`} cx="20" cy={y} r="2" style={pivot("50% 50%")} />
          ))}
        </g>
      </g>
      {/* the left hemisphere of `brain`, closed along its seam, which the traces leave from */}
      <g data-part="half" style={pivot("100% 50%")}>
        <path d="M12 5 10 3H6L4 5v3l-2 2v4l2 2v2l2 2h4l2-2Z" />
        {FOLDS.map((d) => (
          <path key={d} data-part="fold" d={d} />
        ))}
      </g>
    </>
  ),
})
