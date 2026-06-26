import { Volume2 } from "lucide-react"

export function VolumeControl() {
  return (
    <label className="flex items-center gap-2 text-sm text-primary-foreground">
      <Volume2 className="h-4 w-4" />
      <input className="w-24 accent-white" type="range" min="0" max="100" defaultValue="80" />
    </label>
  )
}
