import { UsersRound } from "lucide-react"

type ViewerCounterProps = {
  count: number
}

export function ViewerCounter({ count }: ViewerCounterProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <UsersRound className="h-4 w-4" />
      {count.toLocaleString()} watching
    </div>
  )
}
