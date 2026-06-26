export type StreamStatus = "offline" | "starting" | "live" | "ended"

export type Stream = {
  id: string
  title: string
  roomName: string
  status: StreamStatus
  viewerCount: number
  startedAt?: string
}
