import { Plus, TriangleAlert } from "lucide-react"
import Image from "next/image"
import { useId } from "react"

import type { useProfilePhotoUpload } from "@/hooks/use-profile-photo-upload"
import { cn } from "@/lib/utils"

type ProfilePhotoUploadProps = {
  upload: ReturnType<typeof useProfilePhotoUpload>
}

export function ProfilePhotoUpload({ upload }: ProfilePhotoUploadProps) {
  const feedbackId = useId()
  const {
    getRootProps,
    getInputProps,
    open,
    pickerRef,
    isDragActive,
    previewUrl,
    error,
    handlePreviewError,
  } = upload
  const hasError = Boolean(error)

  return (
    <div className="grid gap-6">
      <div {...getRootProps({ className: "mx-auto w-fit" })}>
        <input {...getInputProps({ "aria-invalid": hasError || undefined })} />
        <button
          type="button"
          ref={pickerRef}
          aria-label={(!previewUrl && "Choose profile photo") || undefined}
          aria-describedby={
            ((hasError || !previewUrl) && feedbackId) || undefined
          }
          onClick={open}
          className={cn(
            "grid justify-items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
            previewUrl && "rounded-lg"
          )}
        >
          <span className="relative block">
            {previewUrl && (
              <Image
                key={previewUrl}
                src={previewUrl}
                alt=""
                width={85}
                height={85}
                unoptimized
                onError={handlePreviewError}
                className="size-[85px] rounded-full object-cover"
              />
            )}
            {!previewUrl && (
              <Image src="/icons/avatar.svg" alt="" width={90} height={90} />
            )}

            {hasError && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#e64649]"
              />
            )}
            {isDragActive && !hasError && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-ring"
              />
            )}

            {!previewUrl && (
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 grid size-[22px] place-items-center rounded-full bg-[#353241] text-white"
              >
                <Plus className="size-3" strokeWidth={3} />
              </span>
            )}
          </span>

          {previewUrl && (
            <span className="text-sm/4 font-medium text-[#5f5f6b] underline underline-offset-2">
              Replace Photo
            </span>
          )}
        </button>
      </div>

      {hasError && (
        <p
          id={feedbackId}
          role="alert"
          className="flex items-start justify-center gap-2.5 text-left text-xs/4 text-[#a82124]"
        >
          <TriangleAlert
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[#353241]"
            strokeWidth={1.6}
          />
          {error}
        </p>
      )}
      {!hasError && !previewUrl && (
        <p id={feedbackId} className="text-center text-xs/4 text-[#5f5f6b]">
          Profile photo required
        </p>
      )}
    </div>
  )
}
