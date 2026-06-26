import { Router } from "express"
import { requireAuth } from "../../middleware/auth.js"
import { validateBody } from "../../middleware/validate.js"
import { getProfile, updateProfile } from "./user.controller.js"
import { updateUserSchema } from "./user.schemas.js"

export const userRouter = Router()

userRouter.get("/me", requireAuth, getProfile)
userRouter.patch("/me", requireAuth, validateBody(updateUserSchema), updateProfile)
