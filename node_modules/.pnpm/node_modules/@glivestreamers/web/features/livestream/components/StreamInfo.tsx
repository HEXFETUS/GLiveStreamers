import { Badge } from "@/components/ui/Badge"

type StreamInfoProps = {
  title: string
  category?: string
}

export function StreamInfo({ title, category = "Live stream" }: StreamInfoProps) {
  return (
    <div className="space-y-2">
      <Badge>{category}</Badge>
      <h1 className="text-2xl font-semibold">{title}</h1>
    </div>
  )
}
