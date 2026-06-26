import { AccessToken } from "livekit-server-sdk"
import { config } from "../../config/env.js"
import type { LiveKitTokenInput } from "./livekit.schemas.js"

export async function createLiveKitToken({
  roomName,
  identity,
  canPublish,
}: LiveKitTokenInput) {
  const accessToken = new AccessToken(
    config.livekitApiKey,
    config.livekitApiSecret,
    { identity },
  )

  accessToken.addGrant({
    room: roomName,
    roomJoin: true,
    canPublish,
    canSubscribe: true,
  })

  return {
    token: await accessToken.toJwt(),
    url: config.livekitUrl,
  }
}
