import type { RequestHandler } from "express"
import type { LoginInput } from "./auth.schemas.js"
import { getCurrentUser, loginStreamer } from "./auth.service.js"

export const login: RequestHandler = async (req, res, next) => {
  try {
    const session = await loginStreamer(req.body as LoginInput)

    res.json(session)
  } catch (error) {
    next(error)
  }
}

export const me: RequestHandler = (_req, res) => {
  res.json({
    user: getCurrentUser(res.locals.user),
  })
}
