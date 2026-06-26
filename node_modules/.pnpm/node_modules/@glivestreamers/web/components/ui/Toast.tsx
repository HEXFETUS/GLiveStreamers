import type { PropsWithChildren } from "react"
import { Card } from "@/components/ui/Card"

type ToastProps = PropsWithChildren<{
  title: string
}>

export function Toast({ title, children }: ToastProps) {
  return (
    <Card className="p-4 shadow-md">
      <p className="font-medium">{title}</p>
      {children ? <div className="mt-1 text-sm text-muted-foreground">{children}</div> : null}
    </Card>
  )
}
