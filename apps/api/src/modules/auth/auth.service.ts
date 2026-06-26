import { getSupabaseAdmin, isSupabaseConfigured } from "../../lib/supabase.js"
import { signAccessToken } from "../../services/jwt.service.js"
import { HttpError } from "../../lib/http-error.js"
import type { LoginInput } from "./auth.schemas.js"
import type { AuthSession, AuthUser } from "./auth.types.js"

const devStreamer: AuthUser = {
  id: "streamer-dev",
  name: "Streamer",
  email: "streamer@example.com",
  role: "streamer",
}

type UserRecord = {
  id: string
  email: string
  name: string
  display_name: string
  role: AuthUser["role"]
}

function createSession(user: AuthUser): AuthSession {
  return {
    accessToken: signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    }),
    user,
  }
}

function loginDevStreamer(input: LoginInput): AuthSession {
  const user = {
    ...devStreamer,
    email: input.email,
  }

  return createSession(user)
}

export async function loginStreamer(input: LoginInput): Promise<AuthSession> {
  if (!isSupabaseConfigured()) {
    return loginDevStreamer(input)
  }

  const { data, error } = await getSupabaseAdmin().rpc("authenticate_streamer", {
    input_email: input.email,
    input_password: input.password,
  })

  if (error) {
    throw new HttpError(503, "Authentication service is unavailable", {
      code: "auth_database_error",
      details: error,
      expose: true,
    })
  }

  const user = Array.isArray(data) ? (data[0] as UserRecord | undefined) : undefined

  if (!user) {
    throw new HttpError(401, "Invalid email or password", {
      code: "invalid_credentials",
    })
  }

  return createSession({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  })
}

export function getCurrentUser(payload: { sub: string; email: string; role: AuthUser["role"] }) {
  return {
    id: payload.sub,
    name: payload.email.split("@")[0] ?? "Streamer",
    email: payload.email,
    role: payload.role,
  } satisfies AuthUser
}
