import { useEffect, useState } from "react"

export function useMediaDevices() {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([])

  useEffect(() => {
    navigator.mediaDevices?.enumerateDevices().then(setDevices).catch(() => {
      setDevices([])
    })
  }, [])

  return devices
}
