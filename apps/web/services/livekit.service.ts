import { api } from "@/services/api"
import type { LiveKitTokenRequest, LiveKitTokenResponse } from "@/types/livekit"

export async function createLiveKitToken(payload: LiveKitTokenRequest) {
  const { data } = await api.post<LiveKitTokenResponse>("/livekit/token", payload)

  return data
}

export async function createViewerLiveKitToken(payload: LiveKitTokenRequest) {
  const { data } = await api.post<LiveKitTokenResponse>(
    "/livekit/viewer-token",
    payload,
  )

  return data
}
