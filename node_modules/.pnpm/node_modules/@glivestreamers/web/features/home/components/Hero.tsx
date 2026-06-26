import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"

export function Hero() {
  return (
    <section className="grid gap-8 py-8 lg:grid-cols-[1fr_380px] lg:items-center">
      <div className="space-y-5">
        <p className="text-sm font-medium text-primary">Click and watch live</p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-normal sm:text-5xl">
          Live streaming with no viewer accounts.
        </h1>
        <p className="max-w-2xl text-base leading-7 text-muted-foreground">
          Viewers land here, open the stream, wait for loading, and watch live.
          Streamers sign in separately to run the broadcast.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/watch">
              Watch stream
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/login">Streamer login</Link>
          </Button>
        </div>
      </div>
      <div className="aspect-video rounded-lg bg-[radial-gradient(circle_at_30%_30%,hsl(221_83%_55%),hsl(240_10%_8%))]" />
    </section>
  )
}
