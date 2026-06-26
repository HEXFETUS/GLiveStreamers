import { useCallback, useRef, useState } from "react"
import {
  ConnectionState,
  RemoteTrack,
  RemoteTrackPublication,
  RemoteParticipant,
  Room,
  RoomEvent,
  Track,
} from "livekit-client"

type WatchInput = {
  url: string
  token: string
  videoElement: HTMLVideoElement | null
  audioElement: HTMLAudioElement | null
}

function attachTrack(
  track: RemoteTrack,
  videoElement: HTMLVideoElement | null,
  audioElement: HTMLAudioElement | null,
) {
  if (track.kind === Track.Kind.Video && videoElement) {
    track.attach(videoElement)
    videoElement.playsInline = true
    void videoElement.play().catch(() => undefined)
  }

  if (track.kind === Track.Kind.Audio && audioElement) {
    track.attach(audioElement)
    void audioElement.play().catch(() => undefined)
  }
}

export function useLiveKitViewer() {
  const roomRef = useRef<Room | null>(null)
  const connectionIdRef = useRef(0)
  const [connectionState, setConnectionState] =
    useState<ConnectionState>(ConnectionState.Disconnected)
  const [lastError, setLastError] = useState<string | null>(null)

  const disconnect = useCallback(() => {
    connectionIdRef.current += 1
    const room = roomRef.current

    if (room) {
      room.remoteParticipants.forEach((participant) => {
        participant.trackPublications.forEach((publication) => {
          publication.track?.detach()
        })
      })
      room.disconnect()
      roomRef.current = null
    }

    setConnectionState(ConnectionState.Disconnected)
  }, [])

  const connect = useCallback(
    async ({ url, token, videoElement, audioElement }: WatchInput) => {
      disconnect()
      setLastError(null)

      const connectionId = connectionIdRef.current + 1
      connectionIdRef.current = connectionId

      const room = new Room({
        adaptiveStream: true,
        dynacast: true,
      })

      const isActiveConnection = () => connectionIdRef.current === connectionId

      room.on(
        RoomEvent.TrackSubscribed,
        (
          track: RemoteTrack,
          _publication: RemoteTrackPublication,
          _participant: RemoteParticipant,
        ) => {
          if (!isActiveConnection()) return
          attachTrack(track, videoElement, audioElement)
        },
      )

      room.on(RoomEvent.TrackUnsubscribed, (track: RemoteTrack) => {
        track.detach()
      })

      room.on(RoomEvent.ConnectionStateChanged, (state: ConnectionState) => {
        if (isActiveConnection()) {
          setConnectionState(state)
        }
      })

      room.on(RoomEvent.Reconnecting, () => {
        if (isActiveConnection()) {
          setConnectionState(ConnectionState.Reconnecting)
        }
      })

      room.on(RoomEvent.Reconnected, () => {
        if (isActiveConnection()) {
          setConnectionState(ConnectionState.Connected)
        }
      })

      room.on(RoomEvent.Disconnected, (reason) => {
        if (isActiveConnection()) {
          setConnectionState(ConnectionState.Disconnected)
          setLastError(reason ? `Disconnected: ${reason}` : "Connection lost.")
        }
      })

      try {
        await room.connect(url, token)
      } catch (error) {
        if (isActiveConnection()) {
          setConnectionState(ConnectionState.Disconnected)
          setLastError(error instanceof Error ? error.message : "Connection failed.")
        }
        room.disconnect()
        throw error
      }

      if (!isActiveConnection()) {
        room.disconnect()
        return
      }

      room.remoteParticipants.forEach((participant) => {
        participant.trackPublications.forEach((publication) => {
          if (publication.track) {
            attachTrack(publication.track, videoElement, audioElement)
          }
        })
      })

      roomRef.current = room
      setConnectionState(ConnectionState.Connected)
    },
    [disconnect],
  )

  return {
    connect,
    connectionState,
    disconnect,
    isConnected: connectionState === ConnectionState.Connected,
    isReconnecting: connectionState === ConnectionState.Reconnecting,
    lastError,
  }
}
