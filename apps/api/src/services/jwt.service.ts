import jwt from "jsonwebtoken"
import { config } from "../config/env.js"

export type JwtUser = {
  sub: string
  email: string
  role: "streamer" | "admin"
}

export function signAccessToken(user: JwtUser) {
  return jwt.sign(user, config.jwtSecret, {
    expiresIn: "12h",
  })
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, config.jwtSecret) as JwtUser
}
