import type { ErrorRequestHandler } from "express"
import { ZodError } from "zod"
import { config } from "../config/env.js"
import { HttpError } from "../lib/http-error.js"

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({
      success: false,
      error: {
        code: "validation_error",
        message: "Validation failed",
        issues: error.issues,
      },
    })
    return
  }

  const status = error instanceof HttpError ? error.status : 500
  const code = error instanceof HttpError ? error.code : "internal_server_error"
  const shouldExpose = error instanceof HttpError ? error.expose : false
  const message =
    shouldExpose && error instanceof Error ? error.message : "Internal server error"

  if (status >= 500) {
    console.error(error)
  }

  res.status(status).json({
    success: false,
    error: {
      code,
      message,
      details:
        config.nodeEnv === "development" && error instanceof HttpError
          ? error.details
          : undefined,
    },
  })
}
