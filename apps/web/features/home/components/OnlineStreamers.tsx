import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { RadioTower } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { LiveBadge } from "@/features/livestream/components/LiveBadge"
import { ViewerCounter } from "@/features/livestream/components/ViewerCounter"
import { getOnlineStreams } from "@/services/stream.service"
import type { Stream } from "@/types/stream"

export function OnlineStreamers() {
  const [streams, setStreams] = useState<Stream[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    async function loadStreams() {
      try {
        setErrorMessage(null)
        const onlineStreams = await getOnlineStreams()

        if (isMounted) {
          setStreams(onlineStreams)
        }
      } catch {
        if (isMounted) {
          setErrorMessage("Unable to load live streamers.")
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    void loadStreams()
    const interval = window.setInterval(loadStreams, 10000)

    return () => {
      isMounted = false
      window.clearInterval(interval)
    }
  }, [])

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Live streamers online</h2>
          <p className="text-sm text-muted-foreground">
            Watch active broadcasts without creating an account.
          </p>
        </div>
        <LiveBadge />
      </div>

      {isLoading ? (
        <Card className="p-6 text-sm text-muted-foreground">Loading streams...</Card>
      ) : null}

      {errorMessage ? (
        <Card className="p-6 text-sm text-destructive">{errorMessage}</Card>
      ) : null}

      {!isLoading && !errorMessage && streams.length === 0 ? (
        <Card className="grid min-h-44 place-items-center p-6 text-center">
          <div>
            <RadioTower className="mx-auto h-8 w-8 text-muted-foreground" />
            <h3 className="mt-3 font-semibold">No streamers online</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Check back soon for live broadcasts.
            </p>
          </div>
        </Card>
      ) : null}

      {streams.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {streams.map((stream) => (
            <Card key={stream.id} className="space-y-4 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {stream.streamer?.displayName ?? stream.streamer?.name ?? "Streamer"}
                  </p>
                  <h3 className="text-lg font-semibold">{stream.title}</h3>
                </div>
                <LiveBadge />
              </div>
              <div className="flex items-center justify-between gap-3">
                <ViewerCounter count={stream.viewerCount} />
                <Button asChild size="sm">
                  <Link to={`/watch/${encodeURIComponent(stream.roomName)}`}>
                    Watch
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : null}
    </section>
  )
}
