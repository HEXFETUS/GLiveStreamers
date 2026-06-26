export function generateRoomName(seed = "stream") {
  return `${seed}-${crypto.randomUUID().slice(0, 8)}`
}
