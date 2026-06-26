import type { PropsWithChildren } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { getStoredSession } from "@/lib/auth-storage"

export function RequireAuth({ children }: PropsWithChildren) {
  const location = useLocation()
  const session = getStoredSession()

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}
