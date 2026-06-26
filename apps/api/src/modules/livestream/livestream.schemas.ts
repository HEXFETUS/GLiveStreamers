import { z } from "zod"

export const startLivestreamSchema = z.object({
  roomName: z.string().min(1),
  title: z.string().min(1).default("GLiveStreamers main broadcast"),
})

export const updateLivestreamStatusSchema = z.object({
  status: z.enum(["offline", "starting", "live", "ended"]),
})

export type StartLivestreamInput = z.infer<typeof startLivestreamSchema>
export type UpdateLivestreamStatusInput = z.infer<typeof updateLivestreamStatusSchema>
