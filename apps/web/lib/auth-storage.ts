import type { LoginResponse } from "@/types/auth"

const SESSION_KEY = "glivestreamers.session"

export function getStoredSession() {
  const value = localStorage.getItem(SESSION_KEY)

  if (!value) return null

  try {
    return JSON.parse(value) as LoginResponse
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export function setStoredSession(session: LoginResponse) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearStoredSession() {
  localStorage.removeItem(SESSION_KEY)
}

export function getAccessToken() {
  return getStoredSession()?.accessToken ?? null
}
