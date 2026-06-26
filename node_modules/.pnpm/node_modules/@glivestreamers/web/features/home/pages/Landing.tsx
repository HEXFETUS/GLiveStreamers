import { Hero } from "@/features/home/components/Hero"
import { OnlineStreamers } from "@/features/home/components/OnlineStreamers"

export function Landing() {
  return (
    <div className="space-y-8">
      <Hero />
      <OnlineStreamers />
    </div>
  )
}
