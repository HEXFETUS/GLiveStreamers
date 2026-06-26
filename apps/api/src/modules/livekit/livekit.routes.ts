import { Router } from "express"
import { requireAuth } from "../../middleware/auth.js"
import { validateBody } from "../../middleware/validate.js"
import { createPublisherToken, createViewerToken } from "./livekit.controller.js"
import { livekitTokenSchema } from "./livekit.schemas.js"

export const livekitRouter = Router()

livekitRouter.post("/viewer-token", validateBody(livekitTokenSchema), createViewerToken)
livekitRouter.post("/token", requireAuth, validateBody(livekitTokenSchema), createPublisherToken)
