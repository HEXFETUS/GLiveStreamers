import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { RadioTower } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { LiveBadge } from "@/features/livestream/components/LiveBadge"
import { StreamInfo } from "@/features/livestream/components/StreamInfo"
import { ViewerCounter } from "@/features/livestream/components/ViewerCounter"
import { useLiveKitViewer } from "@/features/livestream/hooks/useLiveKitViewer"
import { createViewerLiveKitToken } from "@/services/livekit.service"
import { getOnlineStreams, getStreamByRoom } from "@/services/stream.service"
import type { Stream } from "@/types/stream"

export function WatchStream() {
  const { roomName } = useParams()
  const videoRef = useRef<HTMLVideoElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const viewerIdentity = useMemo(() => `viewer-${crypto.randomUUID()}`, [])
  const { connect, disconnect, isConnected, isReconnecting, lastError } =
    useLiveKitViewer()
  const [stream, setStream] = useState<Stream | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    let isMounted = true

    async function loadAndWatch() {
      try {
        setIsLoading(true)
        setErrorMessage(null)

        const selectedStream = roomName
          ? await getStreamByRoom(roomName)
          : (await getOnlineStreams())[0] ?? null

        if (!selectedStream) {
          if (isMounted) {
            setStream(null)
            setErrorMessage("This stream is offline or no longer available.")
          }
          return
        }

        const token = await createViewerLiveKitToken({
          roomName: selectedStream.roomName,
          identity: viewerIdentity,
          canPublish: false,
        })

        await connect({
          url: token.url,
          token: token.token,
          videoElement: videoRef.current,
          audioElement: audioRef.current,
        })

        if (isMounted) {
          setStream(selectedStream)
        }
      } catch {
        if (isMounted) {
          setErrorMessage("Unable to connect to this live stream.")
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    void loadAndWatch()

    return () => {
      isMounted = false
      disconnect()
    }
  }, [connect, disconnect, retryKey, roomName, viewerIdentity])

  const connectionMessage = isLoading
    ? "Connecting to stream..."
    : errorMessage ?? (isReconnecting ? "Reconnecting..." : lastError)

  const showOverlay =
    isLoading || Boolean(errorMessage) || isReconnecting || Boolean(lastError)

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <section className="space-y-4">
        <Card className="relative overflow-hidden bg-zinc-950">
          <video
            ref={videoRef}
            className="aspect-video h-full w-full bg-zinc-950 object-cover"
            playsInline
            controls={false}
          />
          <audio ref={audioRef} />
          {showOverlay ? (
            <div className="absolute inset-0 grid place-items-center bg-black/70 text-white">
              <div className="px-6 text-center">
                <RadioTower className="mx-auto h-8 w-8" />
                <p className="mt-3 font-medium">{connectionMessage}</p>
                {!isLoading && !isReconnecting ? (
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => setRetryKey((current) => current + 1)}
                    >
                      Reconnect
                    </Button>
                    {errorMessage ? (
                      <Button asChild variant="secondary">
                        <Link to="/">Back to live streamers</Link>
                      </Button>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </Card>

        {stream ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StreamInfo
              title={stream.title}
              category={stream.streamer?.displayName ?? "Live stream"}
            />
            <div className="flex items-center gap-3">
              <LiveBadge />
              <ViewerCounter count={stream.viewerCount} />
            </div>
          </div>
        ) : null}
      </section>
      <aside className="space-y-4 rounded-lg border p-4">
        <div>
          <h2 className="font-semibold">Viewer access</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            No login, account, or registration required.
          </p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Connection</p>
          <p className="font-medium">
            {isConnected ? "Connected" : isReconnecting ? "Reconnecting" : "Waiting"}
          </p>
        </div>
        {stream ? (
          <div>
            <p className="text-sm text-muted-foreground">Room</p>
            <p className="break-all font-medium">{stream.roomName}</p>
          </div>
        ) : null}
      </aside>
    </div>
  )
}
