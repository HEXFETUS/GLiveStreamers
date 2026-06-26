import { Camera, RadioTower } from "lucide-react"
import { PageTitle } from "@/components/common/PageTitle"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { generateRoomName } from "@/utils/generateRoomName"

const roomName = generateRoomName("glive")

export function GoLive() {
  return (
    <div className="space-y-6">
      <PageTitle
        title="Go live"
        description="Preview camera, start stream, and publish the live room."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="grid aspect-video place-items-center bg-zinc-950 text-white">
          <div className="text-center">
            <Camera className="mx-auto h-8 w-8" />
            <p className="mt-3 font-medium">Camera preview</p>
          </div>
        </Card>
        <Card className="space-y-4 p-4">
          <div>
            <p className="text-sm text-muted-foreground">Room</p>
            <p className="font-medium">{roomName}</p>
          </div>
          <Button className="w-full">
            <RadioTower className="h-4 w-4" />
            Start stream
          </Button>
        </Card>
      </div>
    </div>
  )
}
