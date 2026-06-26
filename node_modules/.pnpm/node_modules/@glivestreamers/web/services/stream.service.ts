import { api } from "@/services/api"
import type { Stream } from "@/types/stream"

export async function getLiveStream() {
  const { data } = await api.get<Stream>("/streams/live")

  return data
}

export async function getStreamByRoom(roomName: string) {
  const streams = await getOnlineStreams()
  return streams.find((stream) => stream.roomName === roomName) ?? null
}

export async function getOnlineStreams() {
  const { data } = await api.get<{ streams: Stream[] }>("/streams/online")

  return data.streams
}

type StartStreamPayload = {
  roomName: string
  title?: string
}

export async function startStream(payload: StartStreamPayload) {
  const { data } = await api.post<Stream>("/streams/start", payload)

  return data
}
