export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  accessToken: string
  user: {
    id: string
    name: string
    email: string
    role: "streamer" | "admin"
  }
}
