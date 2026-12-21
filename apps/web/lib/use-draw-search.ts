import { useEffect, useMemo, useState } from "react"

import { createDrawIndex, readDoodles, type DrawIndex, type Sketches, type Stroke } from "./draw-search"

let loading: Promise<DrawIndex> | undefined

/** Fetches and builds the index once, the first time someone opens the drawing pad. */
function loadIndex() {
  loading ??= Promise.all([
    fetch("/sketches.json").then((response) => {
      if (!response.ok) throw new Error(`/sketches.json: ${response.status}`)
      return response.json() as Promise<Sketches>
    }),
    // doodles only make the search smarter: without them it still matches the icons' own strokes
    fetch("/doodles.bin")
      .then(async (response) => (response.ok ? readDoodles(await response.arrayBuffer()) : undefined))
      .catch(() => undefined),
  ]).then(([sketches, doodles]) => createDrawIndex(sketches, doodles))
  loading.catch(() => (loading = undefined)) // let the next opening try again
  return loading
}

export interface DrawSearch {
  /** Each icon's place, 0 for the closest. Null until something is drawn and the index is in. */
  places: Map<string, number> | null
  status: "loading" | "ready" | "failed"
}

export function useDrawSearch(open: boolean, strokes: readonly Stroke[]): DrawSearch {
  const [index, setIndex] = useState<DrawIndex | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!open || index) return
    let live = true
    loadIndex().then(
      (loaded) => {
        if (!live) return
        setIndex(loaded)
        setFailed(false)
      },
      () => live && setFailed(true),
    )
    return () => {
      live = false
    }
  }, [open, index])

  const places = useMemo(
    () => (index && strokes.length > 0 ? new Map(index.rank(strokes).map((name, place) => [name, place])) : null),
    [index, strokes],
  )
  return { places, status: index ? "ready" : failed ? "failed" : "loading" }
}
