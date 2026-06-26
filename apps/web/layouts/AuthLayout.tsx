import { Outlet } from "react-router-dom"
import { Logo } from "@/components/common/Logo"

export function AuthLayout() {
  return (
    <main className="grid min-h-screen place-items-center bg-muted/50 px-4">
      <div className="w-full max-w-md space-y-6">
        <Logo />
        <Outlet />
      </div>
    </main>
  )
}
