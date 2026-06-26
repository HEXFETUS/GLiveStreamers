export function OfflineOverlay() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-zinc-950 text-white">
      <div className="text-center">
        <p className="text-lg font-semibold">Stream is offline</p>
        <p className="mt-1 text-sm text-zinc-300">Check back when the streamer goes live.</p>
      </div>
    </div>
  )
}
