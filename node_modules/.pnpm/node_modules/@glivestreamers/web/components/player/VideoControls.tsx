import { Play, Square } from "lucide-react"
import { Button } from "@/components/ui/Button"

type VideoControlsProps = {
  isPlaying?: boolean
}

export function VideoControls({ isPlaying = true }: VideoControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <Button size="icon" variant="secondary" aria-label={isPlaying ? "Pause" : "Play"}>
        {isPlaying ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </Button>
    </div>
  )
}
