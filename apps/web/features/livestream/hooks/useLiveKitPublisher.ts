import { useCallback, useRef, useState } from "react"
import {
  createLocalTracks,
  LocalTrack,
  Room,
  RoomEvent,
  Track,
} from "livekit-client"

type PublishInput = {
  url: string
  token: string
  previewElement: HTMLVideoElement | null
}

export function useLiveKitPublisher() {
  const roomRef = useRef<Room | null>(null)
  const tracksRef = useRef<LocalTrack[]>([])
  const [isPublishing, setIsPublishing] = useState(false)

  const stopPublishing = useCallback(async () => {
    const room = roomRef.current

    tracksRef.current.forEach((track) => {
      track.detach()
      track.stop()
    })
    tracksRef.current = []

    if (room) {
      room.disconnect()
      roomRef.current = null
    }

    setIsPublishing(false)
  }, [])

  const startPublishing = useCallback(
    async ({ url, token, previewElement }: PublishInput) => {
      await stopPublishing()

      const tracks = await createLocalTracks({
        audio: true,
        video: true,
      })
      tracksRef.current = tracks

      const videoTrack = tracks.find((track) => track.source === Track.Source.Camera)

      if (videoTrack && previewElement) {
        videoTrack.attach(previewElement)
        previewElement.muted = true
        previewElement.playsInline = true
        await previewElement.play().catch(() => undefined)
      }

      const room = new Room({
        adaptiveStream: true,
        dynacast: true,
      })

      room.on(RoomEvent.Disconnected, () => {
        setIsPublishing(false)
      })

      await room.connect(url, token)

      for (const track of tracks) {
        await room.localParticipant.publishTrack(track)
      }

      roomRef.current = room
      setIsPublishing(true)
    },
    [stopPublishing],
  )

  return {
    isPublishing,
    startPublishing,
    stopPublishing,
  }
}
