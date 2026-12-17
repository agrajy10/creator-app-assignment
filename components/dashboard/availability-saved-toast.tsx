import { Check } from "lucide-react"

import {
  Toast,
  ToastContent,
  ToastPortal,
  ToastTitle,
  ToastViewport,
  useToastManager,
} from "@/components/ui/toast"

export function AvailabilitySavedToast() {
  const { toasts } = useToastManager()

  return (
    <ToastPortal>
      <ToastViewport className="bottom-8 max-w-[382px] sm:left-4 sm:mx-auto sm:w-auto">
        {toasts.map((item) => (
          <Toast
            key={item.id}
            toast={item}
            className="rounded-xl! border-0 bg-[#2b8e62] text-white shadow-[0_8px_20px_#18171c4d]"
          >
            <ToastContent className="px-4 py-3">
              <Check
                aria-hidden="true"
                className="size-4 shrink-0"
                strokeWidth={1.5}
              />
              <ToastTitle className="text-[13px]/4" />
            </ToastContent>
          </Toast>
        ))}
      </ToastViewport>
    </ToastPortal>
  )
}
