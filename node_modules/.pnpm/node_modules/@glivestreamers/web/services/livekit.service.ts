import { api } from "@/services/api"
import type { LiveKitTokenRequest, LiveKitTokenResponse } from "@/types/livekit"

export async function createLiveKitToken(payload: LiveKitTokenRequest) {
  const { data } = await api.post<LiveKitTokenResponse>("/livekit/token", payload)

  return data
}
