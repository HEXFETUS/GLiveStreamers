import { useRef } from "react"
import { FullscreenButton } from "@/components/player/FullscreenButton"
import { LoadingOverlay } from "@/components/player/LoadingOverlay"
import { OfflineOverlay } from "@/components/player/OfflineOverlay"
import { VideoControls } from "@/components/player/VideoControls"
import { VolumeControl } from "@/components/player/VolumeControl"
import { useFullscreen } from "@/hooks/useFullscreen"

type LivePlayerProps = {
  status?: "loading" | "live" | "offline"
}

export function LivePlayer({ status = "live" }: LivePlayerProps) {
  const playerRef = useRef<HTMLDivElement>(null)
  const { toggleFullscreen } = useFullscreen()

  return (
    <div
      ref={playerRef}
      className="relative aspect-video overflow-hidden rounded-lg bg-zinc-950"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(221_83%_34%),hsl(240_10%_4%))]" />
      {status === "loading" ? <LoadingOverlay /> : null}
      {status === "offline" ? <OfflineOverlay /> : null}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/55 p-3">
        <VideoControls />
        <div className="flex items-center gap-3">
          <VolumeControl />
          <FullscreenButton onClick={() => void toggleFullscreen(playerRef.current)} />
        </div>
      </div>
    </div>
  )
}
