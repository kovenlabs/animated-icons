import { useCallback, useSyncExternalStore } from "react"

/** Whether a media query matches. The static page is rendered as if it were `server`. */
export function useMedia(media: string, server: boolean) {
  return useSyncExternalStore(
    useCallback(
      (onChange) => {
        const query = window.matchMedia(media)
        query.addEventListener("change", onChange)
        return () => query.removeEventListener("change", onChange)
      },
      [media],
    ),
    () => window.matchMedia(media).matches,
    () => server,
  )
}
