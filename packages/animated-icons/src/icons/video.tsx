"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    video: "record" | "zoom" | "nudge"
  }
}

/** The camera body and its lens hood; `video-off` draws the same two. */
const BODY = "M2 6h14v12H2z"
const LENS = "M16 10l6-3v10l-6-3"

/** 2 colors: camera (primary), record light (accent). */
export const Video = createAnimatedIcon({
  name: "video",
  category: "media",
  keywords: ["video camera", "record", "recording", "film", "camcorder", "video call", "webcam"],
  slots: { primary: "camera", accent: "record light" },
  defaultVariant: "record",
  variants: {
    // the record light goes out, then flashes on big and beats once more, like a camera starting to roll
    record: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=light]",
          { scale: [1, 0.3, 1.5, 1, 1.4, 1], opacity: [1, 0, 1, 1, 1, 1] },
          { duration: seconds, times: [0, 0.22, 0.45, 0.62, 0.78, 1], ease: "easeInOut" },
        ),
    },
    // the lens hood pulls back into the body, then racks out wide and settles, zooming in on its subject
    zoom: {
      duration: 800,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=lens]",
          { scaleX: [1, 0.3, 1.08, 1], scaleY: [1, 0.8, 1.25, 1] },
          { duration: seconds, times: [0, 0.35, 0.68, 1], ease: "easeInOut" },
        ),
    },
    // the whole camera draws back, smaller, and pushes in toward the subject
    nudge: {
      duration: 700,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=camera]",
          { x: [0, -1.5, 0.5, 0], scale: [1, 0.84, 1.03, 1] },
          { duration: seconds, times: [0, 0.3, 0.65, 1], ease: ease.out },
        ),
    },
  },
  render: () => (
    <g data-part="camera" style={pivot("50% 50%")}>
      <path d={BODY} />
      {/* the hood opens off the body's right edge; its ends sit on that edge, so it can flex without a seam */}
      <path d={LENS} data-part="lens" style={pivot("0% 50%")} />
      {/* a record light is round, so it gets a true circle */}
      <circle cx="9" cy="12" data-part="light" fill={slot.accent} r="2.5" stroke="none" style={pivot("50% 50%")} />
    </g>
  ),
})
