import { APP_NAME } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex h-14 max-w-6xl items-center px-4 text-sm text-muted-foreground">
        {APP_NAME}
      </div>
    </footer>
  )
}
