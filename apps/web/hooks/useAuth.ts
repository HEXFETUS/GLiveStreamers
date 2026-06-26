import { useCallback, useState } from "react"
import type { LoginResponse } from "@/types/auth"

export function useAuth() {
  const [session, setSession] = useState<LoginResponse | null>(null)

  const signOut = useCallback(() => setSession(null), [])

  return {
    isAuthenticated: Boolean(session),
    session,
    setSession,
    signOut,
  }
}
