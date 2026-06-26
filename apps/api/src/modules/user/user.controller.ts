import type { RequestHandler } from "express"
import type { UpdateUserInput } from "./user.schemas.js"
import { getUserProfile, updateUserProfile } from "./user.service.js"

export const getProfile: RequestHandler = (_req, res) => {
  res.json({
    user: getUserProfile(res.locals.user),
  })
}

export const updateProfile: RequestHandler = (req, res) => {
  res.json({
    user: updateUserProfile(res.locals.user, req.body as UpdateUserInput),
  })
}
