import { Maximize } from "lucide-react"
import { Button } from "@/components/ui/Button"

type FullscreenButtonProps = {
  onClick?: () => void
}

export function FullscreenButton({ onClick }: FullscreenButtonProps) {
  return (
    <Button size="icon" variant="secondary" aria-label="Fullscreen" onClick={onClick}>
      <Maximize className="h-4 w-4" />
    </Button>
  )
}
