import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

export function ModalContainer({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="modal-container"
      className={cn(
        "inline-block rounded-[24px] border border-[#e2e0e6] bg-white p-12 text-[#353241] shadow-[0_4px_12px_rgba(0,0,0,0.09)]",
        className
      )}
      {...props}
    />
  )
}
