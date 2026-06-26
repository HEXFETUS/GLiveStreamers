import { Card } from "@/components/ui/Card"
import { LoginForm } from "@/features/auth/components/LoginForm"

export function Login() {
  return (
    <Card className="p-6">
      <div className="mb-6 space-y-2">
        <h1 className="text-2xl font-semibold">Streamer login</h1>
        <p className="text-sm text-muted-foreground">
          Access is for streamers only.
        </p>
      </div>
      <LoginForm />
    </Card>
  )
}
