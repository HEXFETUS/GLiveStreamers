import { LivePlayer } from "@/features/livestream/components/LivePlayer"
import { LiveBadge } from "@/features/livestream/components/LiveBadge"
import { StreamInfo } from "@/features/livestream/components/StreamInfo"
import { ViewerCounter } from "@/features/livestream/components/ViewerCounter"

export function WatchStream() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <section className="space-y-4">
        <LivePlayer status="live" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StreamInfo title="GLiveStreamers main broadcast" />
          <div className="flex items-center gap-3">
            <LiveBadge />
            <ViewerCounter count={128} />
          </div>
        </div>
      </section>
      <aside className="rounded-lg border p-4">
        <h2 className="font-semibold">Viewer access</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          No login, account, or registration required. Click and watch live.
        </p>
      </aside>
    </div>
  )
}
