import type { StreamStatus as StreamStatusType } from "@/types/stream"

type StreamStatusProps = {
  status: StreamStatusType
}

export function StreamStatus({ status }: StreamStatusProps) {
  return <span className="capitalize text-muted-foreground">{status}</span>
}
