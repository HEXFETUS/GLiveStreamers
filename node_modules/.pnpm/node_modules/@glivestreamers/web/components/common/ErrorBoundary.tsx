import type { ErrorInfo, PropsWithChildren } from "react"
import { Component } from "react"
import { Card } from "@/components/ui/Card"

type ErrorBoundaryState = {
  hasError: boolean
}

export class ErrorBoundary extends Component<
  PropsWithChildren,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <Card className="p-6">
          <h1 className="text-lg font-semibold">Something went wrong.</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Refresh the page and try again.
          </p>
        </Card>
      )
    }

    return this.props.children
  }
}
