import { RadioTower } from "lucide-react"
import { APP_NAME } from "@/lib/constants"

export function Logo() {
  return (
    <div className="flex items-center gap-2 font-semibold">
      <RadioTower className="h-5 w-5 text-primary" />
      <span>{APP_NAME}</span>
    </div>
  )
}
