import { Link } from "react-router-dom"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { LiveBadge } from "@/features/livestream/components/LiveBadge"
import { ViewerCounter } from "@/features/livestream/components/ViewerCounter"

export function LiveNow() {
  return (
    <Card className="flex items-center justify-between gap-4 p-6">
      <div className="space-y-2">
        <LiveBadge />
        <h1 className="text-2xl font-semibold">Main broadcast is live</h1>
        <ViewerCounter count={128} />
      </div>
      <Button asChild>
        <Link to="/watch">Watch stream</Link>
      </Button>
    </Card>
  )
}
