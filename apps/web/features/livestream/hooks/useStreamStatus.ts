import { useState } from "react"
import type { StreamStatus } from "@/types/stream"

export function useStreamStatus(initialStatus: StreamStatus = "offline") {
  const [status, setStatus] = useState<StreamStatus>(initialStatus)

  return { status, setStatus, isLive: status === "live" }
}
