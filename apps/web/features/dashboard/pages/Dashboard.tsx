import { Link } from "react-router-dom"
import { RadioTower, UsersRound, Video } from "lucide-react"
import { PageTitle } from "@/components/common/PageTitle"
import { Button } from "@/components/ui/Button"
import { StatCard } from "@/features/dashboard/components/StatCard"
import { useDashboardStats } from "@/features/dashboard/hooks/useDashboardStats"

export function Dashboard() {
  const stats = useDashboardStats()

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PageTitle
          title="Streamer dashboard"
          description="Manage your broadcast and go live."
        />
        <Button asChild>
          <Link to="/go-live">Go live</Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Live rooms" value={String(stats.liveRooms)} icon={<RadioTower className="h-5 w-5 text-primary" />} />
        <StatCard label="Viewers" value={String(stats.viewers)} icon={<UsersRound className="h-5 w-5 text-primary" />} />
        <StatCard label="Stream status" value={stats.status} icon={<Video className="h-5 w-5 text-primary" />} />
      </div>
    </div>
  )
}
