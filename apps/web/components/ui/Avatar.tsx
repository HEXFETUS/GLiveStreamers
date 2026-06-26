import type { ImgHTMLAttributes } from "react"
import { UserRound } from "lucide-react"
import { cn } from "@/lib/utils"

type AvatarProps = ImgHTMLAttributes<HTMLImageElement> & {
  fallback?: string
}

export function Avatar({ className, fallback, src, alt, ...props }: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={cn("h-10 w-10 rounded-full object-cover", className)}
        {...props}
      />
    )
  }

  return (
    <div
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium",
        className,
      )}
      aria-label={alt}
    >
      {fallback ?? <UserRound className="h-4 w-4" />}
    </div>
  )
}
