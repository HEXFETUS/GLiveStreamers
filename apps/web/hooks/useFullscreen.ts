import { useCallback, useState } from "react"

export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  const toggleFullscreen = useCallback(async (element: HTMLElement | null) => {
    if (!element) return

    if (document.fullscreenElement) {
      await document.exitFullscreen()
      setIsFullscreen(false)
      return
    }

    await element.requestFullscreen()
    setIsFullscreen(true)
  }, [])

  return { isFullscreen, toggleFullscreen }
}
