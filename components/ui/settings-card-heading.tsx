import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

export function SettingsCardHeading({
  className,
  ...props
}: ComponentProps<"h2">) {
  return (
    <h2
      className={cn("text-base/5 font-semibold text-[#18171c]", className)}
      {...props}
    />
  )
}
