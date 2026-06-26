import { Spinner } from "@/components/common/Spinner"

export function Loader() {
  return (
    <div className="flex min-h-40 items-center justify-center">
      <Spinner />
    </div>
  )
}
