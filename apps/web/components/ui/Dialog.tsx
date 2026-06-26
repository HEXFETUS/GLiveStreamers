import type { PropsWithChildren } from "react"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"

type DialogProps = PropsWithChildren<{
  title: string
  open: boolean
  onClose: () => void
}>

export function Dialog({ title, open, onClose, children }: DialogProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4">
      <Card className="w-full max-w-md p-6 shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
        <div className="mt-4">{children}</div>
      </Card>
    </div>
  )
}
