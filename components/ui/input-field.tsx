import { TriangleAlert } from "lucide-react"
import { useId, type ComponentProps } from "react"

import { cn } from "@/lib/utils"

type InputFieldProps = ComponentProps<"input"> & {
  error?: string
}

export function InputField({
  className,
  error,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: InputFieldProps) {
  const errorId = useId()

  return (
    <div className="grid min-w-0 gap-6">
      <input
        {...props}
        data-slot="input-field"
        aria-invalid={error ? true : invalid}
        aria-describedby={
          error ? [describedBy, errorId].join(" ").trim() : describedBy
        }
        className={cn(
          "min-w-0 rounded-[8px] border border-[#e2e0e6] bg-white p-[15px] text-base/6 text-[#353241] placeholder:text-[#6c6c77] disabled:opacity-50 aria-invalid:border-[1.5px] aria-invalid:border-input-error",
          className
        )}
      />
      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-start gap-1.5 text-xs/4 text-input-error"
        >
          <TriangleAlert
            aria-hidden="true"
            strokeWidth={1.6}
            className="mt-px size-3.5 shrink-0 text-[#353241]"
          />
          {error}
        </p>
      )}
    </div>
  )
}
