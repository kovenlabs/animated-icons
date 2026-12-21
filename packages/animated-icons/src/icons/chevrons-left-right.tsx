"use client"

import { createAnimatedIcon } from "../lib/create-icon"

declare module "../lib/types" {
  interface IconVariants {
    "chevrons-left-right": "expand" | "collapse" | "shuffle"
  }
}

/** 1 color. */
export const ChevronsLeftRight = createAnimatedIcon({
  name: "chevrons-left-right",
  family: "chevron",
  category: "arrows",
  keywords: ["resize", "code", "width", "horizontal", "slider", "compare", "expand", "carousel"],
  slots: { primary: "chevrons" },
  defaultVariant: "expand",
  variants: {
    // the chevrons spread apart and close back together, like a handle being pulled wide
    expand: {
      duration: 700,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=left]", { x: [0, -2, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate("[data-part=right]", { x: [0, 2, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // the chevrons press toward the middle and spring back; 1px each, so their arm ends stay apart
    collapse: {
      duration: 650,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=left]", { x: [0, 1, -0.5, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate("[data-part=right]", { x: [0, -1, 0.5, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // one after the other: left nudges left, then right nudges right
    shuffle: {
      duration: 800,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=left]",
            { x: [0, -2.5, 0, 0] },
            { duration: seconds, times: [0, 0.25, 0.5, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=right]",
            { x: [0, 0, 2.5, 0] },
            { duration: seconds, times: [0, 0.5, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* two right-angled chevrons pointing away from each other */}
      <path data-part="left" d="M9 7l-5 5 5 5" />
      <path data-part="right" d="M15 7l5 5-5 5" />
    </>
  ),
})
