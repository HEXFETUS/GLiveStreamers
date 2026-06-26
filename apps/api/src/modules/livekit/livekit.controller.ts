import type { RequestHandler } from "express"
import type { LiveKitTokenInput } from "./livekit.schemas.js"
import { createLiveKitToken } from "./livekit.service.js"
import { HttpError } from "../../lib/http-error.js"

export const createViewerToken: RequestHandler = async (req, res, next) => {
  try {
    const token = await createLiveKitToken({
      ...(req.body as LiveKitTokenInput),
      canPublish: false,
    })

    res.json(token)
  } catch (error) {
    next(error)
  }
}

export const createPublisherToken: RequestHandler = async (req, res, next) => {
  try {
    const input = req.body as LiveKitTokenInput

    if (!input.canPublish) {
      throw new HttpError(400, "Publisher token must request publish permission", {
        code: "publish_permission_required",
      })
    }

    const token = await createLiveKitToken(input)

    res.json(token)
  } catch (error) {
    next(error)
  }
}
