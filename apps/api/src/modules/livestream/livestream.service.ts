import type {
  StartLivestreamInput,
  UpdateLivestreamStatusInput,
} from "./livestream.schemas.js"
import type { Livestream } from "./livestream.types.js"

let currentLivestream: Livestream = {
  id: "main",
  title: "GLiveStreamers main broadcast",
  roomName: "main-live-room",
  status: "offline",
  viewerCount: 0,
  streamer: {
    id: "streamer-dev",
    name: "Streamer",
    displayName: "Streamer",
  },
}

export function getLiveStream() {
  return currentLivestream
}

export function getOnlineLivestreams() {
  return ["starting", "live"].includes(currentLivestream.status)
    ? [currentLivestream]
    : []
}

export function startLivestream(input: StartLivestreamInput) {
  currentLivestream = {
    id: input.roomName,
    title: input.title,
    roomName: input.roomName,
    status: "live",
    viewerCount: 0,
    streamer: currentLivestream.streamer,
    startedAt: new Date().toISOString(),
  }

  return currentLivestream
}

export function updateLivestreamStatus(input: UpdateLivestreamStatusInput) {
  currentLivestream = {
    ...currentLivestream,
    status: input.status,
    endedAt: input.status === "ended" ? new Date().toISOString() : undefined,
  }

  return currentLivestream
}

export function stopLivestream() {
  return updateLivestreamStatus({ status: "ended" })
}
