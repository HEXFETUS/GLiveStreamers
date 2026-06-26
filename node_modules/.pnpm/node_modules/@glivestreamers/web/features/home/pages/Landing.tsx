import { Hero } from "@/features/home/components/Hero"
import { LiveNow } from "@/features/livestream/pages/LiveNow"

export function Landing() {
  return (
    <div className="space-y-8">
      <Hero />
      <LiveNow />
    </div>
  )
}
