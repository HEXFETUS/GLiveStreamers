import type { RequestHandler } from "express"
import { getHealthStatus } from "./health.service.js"

export const healthCheck: RequestHandler = async (_req, res, next) => {
  try {
    res.json(await getHealthStatus())
  } catch (error) {
    next(error)
  }
}
