"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    lemon: "squeeze" | "tumble" | "pucker"
  }
}

/** 2 colors: lemon (primary), leaf and juice (accent). */
export const Lemon = createAnimatedIcon({
  name: "lemon",
  category: "food",
  keywords: ["citrus", "fruit", "lime", "sour", "juice", "lemonade", "vitamin c", "food"],
  slots: { primary: "lemon", accent: "leaf + juice" },
  defaultVariant: "squeeze",
  variants: {
    // lifted and squeezed twice: it flattens and lengthens, and each squeeze sends a drop of juice out of its tip
    squeeze: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=lift]",
            { y: [0, -2, -2, 0], x: [0, 1.5, 1.5, 0] },
            { duration: seconds, times: [0, 0.2, 0.75, 1], ease: ["easeOut", "linear", "easeInOut"] },
          ),
          animate(
            "[data-part=lemon]",
            { scaleY: [1, 1.04, 0.66, 0.98, 0.66, 1.08, 1], scaleX: [1, 0.98, 1.06, 1, 1.06, 0.97, 1] },
            {
              duration: seconds,
              times: [0, 0.14, 0.3, 0.45, 0.6, 0.82, 1],
              ease: ["easeOut", ease.in, "easeOut", ease.in, "easeOut", "easeInOut"],
            },
          ),
          ...[0.26, 0.56].map((delay, i) =>
            animate(
              `[data-part=drop]:nth-of-type(${i + 1})`,
              { y: [0, 1, 8], opacity: [0, 1, 1, 0], scale: [0.4, 1.2, 1] },
              { duration: seconds * 0.4, delay: seconds * delay, ease: "easeIn", opacity: { duration: seconds * 0.4, delay: seconds * delay, times: [0, 0.15, 0.95, 1] } },
            ),
          ),
        ]),
    },
    // rolls away and back, bumping up on its pointed ends: a lemon never rolls smoothly
    tumble: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=lift]",
            { x: [0, 23, -23, 0] },
            { duration: seconds, times: [0, 0.45, 0.451, 1], ease: ["easeIn", snap, "easeOut"] },
          ),
          animate(
            "[data-part=turn]",
            { rotate: [0, 180, 180, 360] },
            { duration: seconds, times: [0, 0.45, 0.451, 1], ease: ["easeIn", snap, "easeOut"] },
          ),
          animate(
            "[data-part=lift]",
            { y: [0, -2.5, 0, -2.5, 0, 0, -2.5, 0, 0] },
            { duration: seconds, times: [0, 0.16, 0.26, 0.38, 0.45, 0.52, 0.64, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // so sour it shudders: it scrunches up from both ends with the leaf standing on end, then lets go
    pucker: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=lemon]",
            { scaleX: [1, 0.74, 0.78, 0.74, 0.78, 1.08, 1], scaleY: [1, 1.12, 1.08, 1.12, 1.08, 0.94, 1] },
            { duration: seconds, times: [0, 0.2, 0.32, 0.44, 0.56, 0.76, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=turn]",
            { rotate: [0, 0, -6, 6, -6, 6, -5, 0, 0] },
            { duration: seconds, times: [0, 0.18, 0.24, 0.31, 0.38, 0.45, 0.52, 0.6, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=leaf]",
            { rotate: [0, 40, 34, 40, 34, -14, 0] },
            { duration: seconds, times: [0, 0.2, 0.32, 0.44, 0.56, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="lift">
        <g data-part="turn" style={pivot("50% 50%")}>
          {/* drawn lying flat, then tipped up onto one end; its squeezes run along its own length */}
          <g transform="rotate(-35 12 12)">
            <g data-part="lemon" style={pivot("50% 50%")}>
              <path d="M.5 14l3-2 3-3.5L10 7h2.5L16 8.5l3 3.5 2.5 2-2.5 2-3 3.5-3.5 1.5H10l-3.5-1.5-3-3.5Z" />
              {/* the leaf grows from the stem end and turns about it */}
              <path
                data-part="leaf"
                d="M21.5 13l-1-4.5L16.5 5 12 4l2.5 4Z"
                fill={slot.accent}
                stroke="none"
                style={pivot("100% 100%")}
              />
            </g>
          </g>
        </g>
      </g>
      <g fill={slot.accent} stroke="none">
        {[0, 1].map((i) => (
          <path key={i} data-part="drop" d="M5 17l1.5 2.5L5 21l-1.5-1.5Z" style={flash()} />
        ))}
      </g>
    </>
  ),
})
