import { useState } from "react"
import type { LoginFormValues } from "@/features/auth/schemas/login.schema"

export function useLogin() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function submitLogin(values: LoginFormValues) {
    setIsSubmitting(true)
    await Promise.resolve(values)
    setIsSubmitting(false)
  }

  return { isSubmitting, submitLogin }
}
