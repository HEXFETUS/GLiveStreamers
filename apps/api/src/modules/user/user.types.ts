export type UserProfile = {
  id: string
  email: string
  name: string
  displayName: string
  bio?: string
  role: "streamer" | "admin"
}
