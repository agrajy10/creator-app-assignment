import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ActionButton({
  className,
  ...props
}: ComponentProps<"button">) {
  return (
    <Button
      type="button"
      size="auto"
      className={cn(
        "rounded-[8px] border-0 px-6 py-3 text-base/6 font-semibold text-white disabled:bg-[#e5e5e8] disabled:text-[#a6a6ad] disabled:opacity-100",
        className
      )}
      {...props}
    />
  )
}
