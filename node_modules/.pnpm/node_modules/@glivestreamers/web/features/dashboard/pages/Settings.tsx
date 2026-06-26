import { PageTitle } from "@/components/common/PageTitle"
import { Card } from "@/components/ui/Card"

export function Settings() {
  return (
    <div className="space-y-6">
      <PageTitle title="Settings" description="Streamer account and broadcast settings." />
      <Card className="p-4 text-sm text-muted-foreground">
        Settings controls will live here.
      </Card>
    </div>
  )
}
