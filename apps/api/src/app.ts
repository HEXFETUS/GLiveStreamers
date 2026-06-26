import cors from "cors"
import express from "express"
import { errorHandler } from "./middleware/error-handler.js"
import { notFoundHandler } from "./middleware/not-found.js"
import { authRouter } from "./modules/auth/auth.routes.js"
import { config } from "./config/env.js"
import { healthRouter } from "./modules/health/health.routes.js"
import { livekitRouter } from "./modules/livekit/livekit.routes.js"
import { livestreamRouter } from "./modules/livestream/livestream.routes.js"
import { userRouter } from "./modules/user/user.routes.js"

export const app = express()

app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
  }),
)
app.use(express.json())

app.use("/health", healthRouter)
app.use("/auth", authRouter)
app.use("/livekit", livekitRouter)
app.use("/livestream", livestreamRouter)
app.use("/streams", livestreamRouter)
app.use("/users", userRouter)

app.use(notFoundHandler)
app.use(errorHandler)
