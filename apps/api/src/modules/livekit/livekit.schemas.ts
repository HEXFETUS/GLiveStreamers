import { z } from "zod"

export const livekitTokenSchema = z.object({
  roomName: z.string().min(1),
  identity: z.string().min(1),
  canPublish: z.boolean().default(false),
})

export type LiveKitTokenInput = z.infer<typeof livekitTokenSchema>
