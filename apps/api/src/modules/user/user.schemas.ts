import { z } from "zod"

export const updateUserSchema = z.object({
  name: z.string().min(1).optional(),
  displayName: z.string().min(1).optional(),
  bio: z.string().max(500).optional(),
})

export type UpdateUserInput = z.infer<typeof updateUserSchema>
