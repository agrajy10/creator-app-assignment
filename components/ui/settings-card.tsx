import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

export function SettingsCard({
  className,
  ...props
}: ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "space-y-3 rounded-[14px] border border-[#dedde4] bg-white p-5 text-xs/4 text-[#5c5d6a]",
        className
      )}
      {...props}
    />
  )
}
