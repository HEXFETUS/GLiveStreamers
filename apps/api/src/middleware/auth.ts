import type { RequestHandler } from "express"
import { verifyAccessToken } from "../services/jwt.service.js"

export const requireAuth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null

  if (!token) {
    res.status(401).json({ message: "Missing bearer token" })
    return
  }

  try {
    res.locals.user = verifyAccessToken(token)
    next()
  } catch {
    res.status(401).json({ message: "Invalid bearer token" })
  }
}
