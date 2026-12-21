"use client"

import { Eraser, Undo2 } from "lucide-react"
import { useEffect, useRef, useState, type PointerEvent } from "react"

import { ConstructionGrid } from "@/components/style/drafting"
import { Button } from "@/components/ui/button"
import type { CatalogIcon } from "@/lib/catalog"
import type { Point, Stroke } from "@/lib/draw-search"
import { useIconStyle } from "@/lib/icon-style"
import type { DrawSearch } from "@/lib/use-draw-search"
import { cn } from "@/lib/utils"

/** Skip points closer than this to the last one, in grid units: a slow hand sends hundreds. */
const MIN_STEP = 0.15

/** How many matches show under the sheet, so you see them while you draw: the sheet can cover the grid. */
const SHOWN = 6

const pathOf = (stroke: Stroke) =>
  // a tap is a dot: a line too short to see, which the round caps turn into one
  stroke.length === 1 ? `M${stroke[0]!.join(" ")}h0.01` : `M${stroke.map((point) => point.join(" ")).join("L")}`

/** A drawing as a small picture of itself, for the button that opens the sheet. */
export function DrawingThumbnail({ strokes, className }: { strokes: readonly Stroke[]; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {strokes.map((stroke, i) => (
        <path key={i} d={pathOf(stroke)} />
      ))}
    </svg>
  )
}

/** A 24 × 24 sheet to draw the icon you're after on. Each finished stroke searches again. */
export function DrawPad({
  strokes,
  onStrokes,
  onPick,
  onDone,
  matches,
  status,
}: {
  strokes: readonly Stroke[]
  onStrokes: (strokes: readonly Stroke[]) => void
  onPick: (name: string) => void
  /** Closes the sheet, where it covers the grid: adds a button that leads to the matches. */
  onDone?: () => void
  /** The icons closest to the drawing, best first; empty while there's nothing to match. */
  matches: readonly CatalogIcon[]
  status: DrawSearch["status"]
}) {
  const { style } = useIconStyle()
  const [current, setCurrent] = useState<Stroke | null>(null)
  // the pointer that's drawing: a second finger or a resting palm doesn't join in
  const pointer = useRef<number | null>(null)
  const points = useRef<Point[]>([])

  const undo = () => onStrokes(strokes.slice(0, -1))

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]")
      if (typing || event.shiftKey || event.key.toLowerCase() !== "z" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      onStrokes(strokes.slice(0, -1))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [strokes, onStrokes])

  const add = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const moves = event.nativeEvent.getCoalescedEvents?.() ?? []
    for (const { clientX, clientY } of moves.length > 0 ? moves : [event.nativeEvent]) {
      const on = (value: number, size: number) => Math.round(Math.min(24, Math.max(0, (value / size) * 24)) * 100) / 100
      const point: Point = [on(clientX - box.left, box.width), on(clientY - box.top, box.height)]
      const last = points.current.at(-1)
      if (!last || Math.hypot(point[0] - last[0], point[1] - last[1]) >= MIN_STEP) points.current.push(point)
    }
    setCurrent([...points.current])
  }

  const start = (event: PointerEvent<SVGSVGElement>) => {
    if (pointer.current !== null || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pointer.current = event.pointerId
    points.current = []
    add(event)
  }

  const finish = (event: PointerEvent<SVGSVGElement>) => {
    if (pointer.current !== event.pointerId) return
    pointer.current = null
    setCurrent(null)
    if (points.current.length > 0) onStrokes([...strokes, points.current])
  }

  const empty = strokes.length === 0 && !current

  return (
    <div className="flex flex-col gap-3">
      {/* never taller than half the screen, so the matches stay in view; a stroke isn't a swipe that closes the drawer */}
      <div
        data-base-ui-swipe-ignore
        className="relative mx-auto aspect-square w-full max-w-[50dvh] border border-[var(--keyline)]/40 bg-background"
      >
        <ConstructionGrid />
        <svg
          viewBox="0 0 24 24"
          role="img"
          aria-label={strokes.length === 0 ? "Drawing sheet, empty" : `Drawing sheet, ${strokes.length} strokes`}
          className="absolute inset-0 size-full cursor-crosshair touch-none select-none"
          fill="none"
          stroke="var(--icon-primary)"
          strokeWidth={style.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          onPointerDown={start}
          onPointerMove={(event) => pointer.current === event.pointerId && add(event)}
          onPointerUp={finish}
          onPointerCancel={finish}
        >
          {strokes.map((stroke, i) => (
            <path key={i} d={pathOf(stroke)} />
          ))}
          {current && <path d={pathOf(current)} />}
        </svg>
        {empty && (
          <p className="pointer-events-none absolute inset-x-0 bottom-[12%] text-center text-sm text-muted-foreground">
            <span className="bg-background px-1.5 py-0.5">Draw here</span>
          </p>
        )}
      </div>

      <div role="group" aria-label="Closest icons" className="grid grid-cols-6 pt-px pl-px">
        {Array.from({ length: SHOWN }, (_, i) => {
          const Icon = matches[i]
          const cell = "-mt-px -ml-px flex aspect-square items-center justify-center border"
          return Icon ? (
            <button
              key={i}
              type="button"
              aria-label={Icon.meta.name}
              title={Icon.meta.name}
              onClick={() => onPick(Icon.meta.name)}
              className={cn(
                cell,
                "transition-colors hover:bg-muted focus-visible:relative focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--keyline)]",
              )}
            >
              <Icon size={28} trigger="hover" aria-hidden />
            </button>
          ) : (
            <span key={i} className={cn(cell, "border-dashed")} aria-hidden />
          )
        })}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={undo} disabled={strokes.length === 0}>
          <Undo2 /> Undo
        </Button>
        <Button variant="outline" onClick={() => onStrokes([])} disabled={strokes.length === 0}>
          <Eraser /> Clear
        </Button>
        {onDone && matches.length > 0 && (
          <Button className="ml-auto" onClick={onDone}>
            See all {matches.length}
          </Button>
        )}
      </div>

      <p className="text-xs text-pretty text-muted-foreground" aria-live="polite">
        {status === "failed"
          ? "The drawing search didn't load. Check your connection, then reopen this."
          : status === "loading" && strokes.length > 0
            ? "Getting the icons ready…"
            : "Rough is fine: outline first, then a detail or two. Nothing you draw leaves this browser."}
      </p>
      <p className="text-xs text-muted-foreground">
        Doodles learned from{" "}
        <a
          href="https://github.com/googlecreativelab/quickdraw-dataset"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          Quick, Draw!
        </a>{" "}
        (CC BY 4.0)
      </p>
    </div>
  )
}
