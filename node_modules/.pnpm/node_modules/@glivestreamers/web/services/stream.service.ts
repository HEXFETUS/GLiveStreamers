import { api } from "@/services/api"
import type { Stream } from "@/types/stream"

export async function getLiveStream() {
  const { data } = await api.get<Stream>("/streams/live")

  return data
}

export async function startStream(roomName: string) {
  const { data } = await api.post<Stream>("/streams/start", { roomName })

  return data
}
