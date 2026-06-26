import { Link, Outlet, useNavigate } from "react-router-dom"
import { Logo } from "@/components/common/Logo"
import { Button } from "@/components/ui/Button"
import { clearStoredSession } from "@/lib/auth-storage"

export function BlankLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    clearStoredSession()
    navigate("/login", { replace: true })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo />
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/go-live">Go live</Link>
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
