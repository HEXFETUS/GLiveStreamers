import type { ReactNode } from "react"
import { Card } from "@/components/ui/Card"

type StatCardProps = {
  label: string
  value: string
  icon?: ReactNode
}

export function StatCard({ label, value, icon }: StatCardProps) {
  return (
    <Card className="flex items-center justify-between p-4">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </div>
      {icon}
    </Card>
  )
}
