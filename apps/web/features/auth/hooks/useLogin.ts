import { useState } from "react"
import { AxiosError } from "axios"
import { useLocation, useNavigate } from "react-router-dom"
import type { LoginFormValues } from "@/features/auth/schemas/login.schema"
import { login } from "@/features/auth/services/auth.service"
import { setStoredSession } from "@/lib/auth-storage"

type ApiErrorResponse = {
  error?: {
    message?: string
  }
  message?: string
}

export function useLogin() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const navigate = useNavigate()
  const location = useLocation()

  async function submitLogin(values: LoginFormValues) {
    try {
      setIsSubmitting(true)
      setErrorMessage(null)

      const session = await login(values)
      setStoredSession(session)

      const redirectTo =
        (location.state as { from?: { pathname?: string } } | null)?.from
          ?.pathname ?? "/dashboard"

      navigate(redirectTo, { replace: true })
    } catch (error) {
      if (error instanceof AxiosError) {
        const response = error.response?.data as ApiErrorResponse | undefined
        setErrorMessage(
          response?.error?.message ?? response?.message ?? "Unable to sign in.",
        )
        return
      }

      setErrorMessage("Unable to sign in.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return { errorMessage, isSubmitting, submitLogin }
}
