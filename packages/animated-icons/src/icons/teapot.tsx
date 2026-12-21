"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    teapot: "pour" | "whistle" | "waddle"
  }
}

/** 2 colors: pot (primary), lid, tea and steam (accent). */
export const Teapot = createAnimatedIcon({
  name: "teapot",
  category: "food",
  keywords: ["tea", "kettle", "brew", "hot drink", "pour", "kitchen", "afternoon tea", "steam"],
  slots: { primary: "pot", accent: "lid + tea + steam" },
  defaultVariant: "pour",
  variants: {
    // lifted and tipped over its spout: a stream of tea runs out, the lid slips towards it, and the last of it
    // is flicked back as the pot is set down
    pour: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          // held up away from you it shrinks a little, so the tipped spout stays inside the frame
          animate(
            "[data-part=teapot]",
            {
              rotate: [0, 4, -28, -28, 5, 0],
              x: [0, 0, 2.5, 2.5, 0, 0],
              y: [0, 0, -3, -3, 0, 0],
              scale: [1, 1, 0.84, 0.84, 1, 1],
            },
            {
              duration: seconds,
              times: [0, 0.1, 0.34, 0.66, 0.86, 1],
              ease: ["easeInOut", "easeInOut", "linear", "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=lid]",
            { x: [0, -1, -1, 0.4, 0], rotate: [0, -5, -5, 3, 0] },
            { duration: seconds, times: [0, 0.38, 0.64, 0.86, 1], ease: "easeInOut" },
          ),
          // the stream falls from the spout, then its tail falls after it
          animate(
            "[data-part=stream]",
            { opacity: [0, 1, 1, 1, 0], scaleY: [0.05, 0.1, 1, 1, 1], y: [0, 0, 0, 0, 9] },
            {
              duration: seconds * 0.5,
              delay: seconds * 0.3,
              times: [0, 0.05, 0.3, 0.7, 1],
              ease: ["linear", "easeIn", "linear", "easeIn"],
            },
          ),
        ]),
    },
    // on the boil: the pot trembles, the lid chatters up and down, and steam whistles out of the spout
    whistle: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=teapot]",
            { x: [0, -0.5, 0.5, -0.5, 0.5, -0.5, 0.5, -0.5, 0.5, 0], scaleY: [1, 0.98, 1.02, 0.98, 1.02, 0.98, 1.02, 0.99, 1, 1] },
            { duration: seconds, ease: "linear" },
          ),
          animate(
            "[data-part=lid]",
            { y: [0, -1.6, 0, -1.8, 0, -1.8, 0, -1.4, 0], rotate: [0, -7, 0, 7, 0, -7, 0, 5, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          ...[0.08, 0.38, 0.66].map((delay, i) =>
            animate(
              `[data-part=steam]:nth-of-type(${i + 1})`,
              { opacity: [0, 1, 0], y: [1.5, 0, -2.5], scale: [0.5, 1, 1.15] },
              { duration: seconds * 0.34, delay: seconds * delay, ease: "easeOut" },
            ),
          ),
        ]),
    },
    // short and stout: it waddles from foot to foot, the lid tilting a beat behind
    waddle: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=teapot]",
            {
              rotate: [0, -9, 0, 9, 0, -7, 0, 0],
              y: [0, -1.4, 0, -1.4, 0, -1, 0, 0],
              scaleY: [1, 1.03, 0.92, 1.03, 0.92, 1.02, 0.94, 1],
            },
            { duration: seconds, times: [0, 0.14, 0.28, 0.42, 0.56, 0.7, 0.84, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=lid]",
            { rotate: [0, 0, 9, -9, 9, -6, 3, 0], y: [0, 0, -0.8, 0, -0.8, 0, 0, 0] },
            { duration: seconds, times: [0, 0.12, 0.26, 0.42, 0.56, 0.72, 0.86, 1], ease: ease.inOut },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <path data-part="stream" d="M3.5 15v9" stroke={slot.accent} style={flash("50% 0%")} />
      <g stroke={slot.accent}>
        {[0, 1, 2].map((i) => (
          <path key={i} data-part="steam" d="M2 7L3.5 5.5 2 4l1.5-1.5" style={flash("50% 100%")} />
        ))}
      </g>
      <g data-part="teapot" style={pivot("50% 100%")}>
        {/* a round-bellied pot: spout on the left, square handle on the right */}
        <path d="M7 9h9l2 3v5l-3 4H8l-3-4v-5Z" />
        <path d="M5 17L2 10M18 11h4v5l-4 1" />
        <g data-part="lid" style={pivot("50% 100%")}>
          <path d="M7 5h9" stroke={slot.accent} />
          <path d="M10 5l.5-3h2l.5 3Z" fill={slot.accent} stroke="none" />
        </g>
      </g>
    </>
  ),
})
