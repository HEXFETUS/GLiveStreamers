export type UserRole = "streamer" | "admin"

export type AuthUser = {
  id: string
  name: string
  email: string
  role: UserRole
}

export type AuthSession = {
  accessToken: string
  user: AuthUser
}
