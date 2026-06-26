import { NavLink } from "react-router-dom"
import { Logo } from "@/components/common/Logo"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const viewerLinks = [
  { href: "/", label: "Home" },
  { href: "/watch", label: "Watch" },
]

export function Header() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="flex items-center gap-1">
          {viewerLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground",
                  isActive && "bg-accent text-accent-foreground",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button asChild size="sm" variant="outline">
            <NavLink to="/login">Streamer login</NavLink>
          </Button>
        </nav>
      </div>
    </header>
  )
}
