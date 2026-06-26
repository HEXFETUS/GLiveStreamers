import { getDatabaseStatus } from "../../services/database.service.js"

export async function getHealthStatus() {
  return {
    ok: true,
    service: "glivestreamers-api",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    database: await getDatabaseStatus(),
  }
}
