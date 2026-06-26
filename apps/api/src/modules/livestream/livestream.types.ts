export type LivestreamStatus = "offline" | "starting" | "live" | "ended"

export type Livestream = {
  id: string
  title: string
  roomName: string
  status: LivestreamStatus
  viewerCount: number
  streamer: {
    id: string
    name: string
    displayName: string
  }
  startedAt?: string
  endedAt?: string
}
