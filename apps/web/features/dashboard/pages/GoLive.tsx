import { useEffect, useMemo, useRef, useState } from "react"
import { AxiosError } from "axios"
import { RadioTower, Square } from "lucide-react"
import { PageTitle } from "@/components/common/PageTitle"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { useLiveKitPublisher } from "@/features/livestream/hooks/useLiveKitPublisher"
import { createLiveKitToken } from "@/services/livekit.service"
import { startStream } from "@/services/stream.service"
import { getStoredSession } from "@/lib/auth-storage"
import { generateRoomName } from "@/utils/generateRoomName"

type ApiErrorResponse = {
  error?: {
    message?: string
  }
  message?: string
}

export function GoLive() {
  const roomName = useMemo(() => generateRoomName("glive"), [])
  const previewRef = useRef<HTMLVideoElement>(null)
  const { isPublishing, startPublishing, stopPublishing } = useLiveKitPublisher()
  const [isStarting, setIsStarting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [livekitUrl, setLivekitUrl] = useState<string | null>(null)
  const [streamStatus, setStreamStatus] = useState<string>("Ready")

  useEffect(() => {
    return () => {
      void stopPublishing()
    }
  }, [stopPublishing])

  async function handleStartStream() {
    const session = getStoredSession()

    if (!session) {
      setErrorMessage("Your session expired. Please sign in again.")
      return
    }

    try {
      setIsStarting(true)
      setErrorMessage(null)

      const stream = await startStream({
        roomName,
        title: "GLiveStreamers main broadcast",
      })

      const livekitToken = await createLiveKitToken({
        roomName: stream.roomName,
        identity: session.user.id,
        canPublish: true,
      })

      await startPublishing({
        url: livekitToken.url,
        token: livekitToken.token,
        previewElement: previewRef.current,
      })

      setStreamStatus(stream.status)
      setLivekitUrl(livekitToken.url)
    } catch (error) {
      if (error instanceof AxiosError) {
        const response = error.response?.data as ApiErrorResponse | undefined
        setErrorMessage(
          response?.error?.message ??
            response?.message ??
            "Unable to start stream.",
        )
        return
      }

      setErrorMessage("Unable to start stream.")
    } finally {
      setIsStarting(false)
    }
  }

  async function handleStopPreview() {
    await stopPublishing()
    setStreamStatus("Ready")
  }

  return (
    <div className="space-y-6">
      <PageTitle
        title="Go live"
        description="Preview camera, start stream, and publish the live room."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="relative overflow-hidden bg-zinc-950">
          <video
            ref={previewRef}
            className="aspect-video h-full w-full bg-zinc-950 object-cover"
            muted
            playsInline
          />
          {!isPublishing ? (
            <div className="absolute inset-0 grid place-items-center text-white">
              <div className="text-center">
                <RadioTower className="mx-auto h-8 w-8" />
                <p className="mt-3 font-medium">Camera preview</p>
              </div>
            </div>
          ) : null}
        </Card>
        <Card className="space-y-4 p-4">
          <div>
            <p className="text-sm text-muted-foreground">Room</p>
            <p className="font-medium">{roomName}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <p className="font-medium capitalize">{streamStatus}</p>
          </div>
          {livekitUrl ? (
            <div>
              <p className="text-sm text-muted-foreground">LiveKit</p>
              <p className="break-all text-sm font-medium">{livekitUrl}</p>
            </div>
          ) : null}
          <Button
            className="w-full"
            disabled={isStarting || isPublishing}
            onClick={handleStartStream}
          >
            <RadioTower className="h-4 w-4" />
            {isStarting ? "Starting..." : isPublishing ? "Live" : "Start stream"}
          </Button>
          {isPublishing ? (
            <Button className="w-full" variant="outline" onClick={handleStopPreview}>
              <Square className="h-4 w-4" />
              Stop camera
            </Button>
          ) : null}
          {errorMessage ? (
            <p className="text-sm font-medium text-destructive">{errorMessage}</p>
          ) : null}
        </Card>
      </div>
    </div>
  )
}
