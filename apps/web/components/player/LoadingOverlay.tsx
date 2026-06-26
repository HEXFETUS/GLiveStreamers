import { Spinner } from "@/components/common/Spinner"

export function LoadingOverlay() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-black/60 text-white">
      <div className="flex items-center gap-2">
        <Spinner />
        <span className="text-sm">Loading stream</span>
      </div>
    </div>
  )
}
