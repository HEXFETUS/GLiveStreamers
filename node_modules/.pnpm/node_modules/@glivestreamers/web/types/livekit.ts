export type LiveKitTokenRequest = {
  roomName: string
  identity: string
  canPublish?: boolean
}

export type LiveKitTokenResponse = {
  token: string
  url: string
}
