export class HttpError extends Error {
  status: number
  code: string
  details?: unknown
  expose: boolean

  constructor(
    status: number,
    message: string,
    options: { code?: string; details?: unknown; expose?: boolean } = {},
  ) {
    super(message)
    this.status = status
    this.code = options.code ?? "http_error"
    this.details = options.details
    this.expose = options.expose ?? status < 500
  }
}
