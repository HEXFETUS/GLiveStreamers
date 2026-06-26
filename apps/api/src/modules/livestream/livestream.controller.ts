import type { RequestHandler } from "express"
import type {
  StartLivestreamInput,
  UpdateLivestreamStatusInput,
} from "./livestream.schemas.js"
import {
  getLiveStream,
  getOnlineLivestreams,
  startLivestream,
  stopLivestream,
  updateLivestreamStatus,
} from "./livestream.service.js"

export const getOnline: RequestHandler = (_req, res) => {
  res.json({
    streams: getOnlineLivestreams(),
  })
}

export const getLive: RequestHandler = (_req, res) => {
  res.json(getLiveStream())
}

export const start: RequestHandler = (req, res) => {
  res.json(startLivestream(req.body as StartLivestreamInput))
}

export const updateStatus: RequestHandler = (req, res) => {
  res.json(updateLivestreamStatus(req.body as UpdateLivestreamStatusInput))
}

export const stop: RequestHandler = (_req, res) => {
  res.json(stopLivestream())
}
