import { useMemo } from "react"
import { env } from "@/lib/env"

export function useLiveKit(roomName: string) {
  return useMemo(
    () => ({
      roomName,
      serverUrl: env.livekitUrl,
      isConfigured: Boolean(env.livekitUrl),
    }),
    [roomName],
  )
}
