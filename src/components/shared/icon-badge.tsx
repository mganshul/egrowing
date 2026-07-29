import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface IconBadgeProps {
  icon: LucideIcon
  className?: string
  iconClassName?: string
  size?: "sm" | "md" | "lg"
}

const sizeMap = {
  sm: { wrapper: "size-10 rounded-xl", icon: "size-5" },
  md: { wrapper: "size-12 rounded-2xl", icon: "size-6" },
  lg: { wrapper: "size-14 rounded-2xl", icon: "size-7" },
}

export function IconBadge({ icon: Icon, className, iconClassName, size = "md" }: IconBadgeProps) {
  const dims = sizeMap[size]
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center bg-gradient-brand text-white shadow-glow-brand",
        dims.wrapper,
        className
      )}
    >
      <Icon className={cn(dims.icon, iconClassName)} strokeWidth={2} />
    </div>
  )
}
