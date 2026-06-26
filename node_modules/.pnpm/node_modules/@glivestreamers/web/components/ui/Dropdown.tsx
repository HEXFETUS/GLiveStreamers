import type { PropsWithChildren } from "react"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"

type DropdownProps = PropsWithChildren<{
  label: string
}>

export function Dropdown({ label, children }: DropdownProps) {
  return (
    <details className="relative inline-block">
      <summary className="list-none">
        <Button type="button" variant="outline" size="sm">
          {label}
        </Button>
      </summary>
      <Card className="absolute right-0 z-20 mt-2 min-w-44 p-2 shadow-md">
        {children}
      </Card>
    </details>
  )
}
