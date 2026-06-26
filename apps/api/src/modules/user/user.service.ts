import type { JwtUser } from "../../services/jwt.service.js"
import type { UpdateUserInput } from "./user.schemas.js"
import type { UserProfile } from "./user.types.js"

let profile: UserProfile | null = null

export function getUserProfile(user: JwtUser): UserProfile {
  profile ??= {
    id: user.sub,
    email: user.email,
    name: user.email.split("@")[0] ?? "Streamer",
    displayName: "Streamer",
    role: user.role,
  }

  return profile
}

export function updateUserProfile(user: JwtUser, input: UpdateUserInput): UserProfile {
  const current = getUserProfile(user)

  profile = {
    ...current,
    ...input,
  }

  return profile
}
