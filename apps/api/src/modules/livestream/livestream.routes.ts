import { Router } from "express"
import { requireAuth } from "../../middleware/auth.js"
import { validateBody } from "../../middleware/validate.js"
import {
  getLive,
  getOnline,
  start,
  stop,
  updateStatus,
} from "./livestream.controller.js"
import {
  startLivestreamSchema,
  updateLivestreamStatusSchema,
} from "./livestream.schemas.js"

export const livestreamRouter = Router()

livestreamRouter.get("/online", getOnline)
livestreamRouter.get("/live", getLive)
livestreamRouter.post("/start", requireAuth, validateBody(startLivestreamSchema), start)
livestreamRouter.patch(
  "/status",
  requireAuth,
  validateBody(updateLivestreamStatusSchema),
  updateStatus,
)
livestreamRouter.post("/stop", requireAuth, stop)
