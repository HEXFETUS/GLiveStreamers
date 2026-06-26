import { createServer } from "node:http"
import { app } from "./app.js"
import { config } from "./config/env.js"

const server = createServer(app)

server.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`)
})
