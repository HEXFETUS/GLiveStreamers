import { Router } from "express"
import { requireAuth } from "../../middleware/auth.js"
import { validateBody } from "../../middleware/validate.js"
import { login, me } from "./auth.controller.js"
import { loginSchema } from "./auth.schemas.js"

export const authRouter = Router()

authRouter.post("/login", validateBody(loginSchema), login)
authRouter.get("/me", requireAuth, me)
