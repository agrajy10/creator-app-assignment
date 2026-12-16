import { Dialog } from "@base-ui/react/dialog"
import { ImageIcon } from "lucide-react"
import Cropper from "react-easy-crop"

import { ActionButton } from "@/components/ui/action-button"
import { ModalContainer } from "@/components/ui/modal-container"
import { useProfilePhotoCrop } from "@/hooks/use-profile-photo-crop"
import type { ProfilePhotoDraft } from "@/hooks/use-profile-photo-upload"

type ProfilePhotoCropDialogProps = {
  draft: ProfilePhotoDraft
  onCancel: () => void
  onSave: (draftUrl: string, photo: Blob) => void
}

export function ProfilePhotoCropDialog({
  draft,
  onCancel,
  onSave,
}: ProfilePhotoCropDialogProps) {
  const {
    stageRef,
    zoomRef,
    diameter,
    crop,
    setCrop,
    zoom,
    setZoom,
    isSaveDisabled,
    error,
    trackImage,
    trackCrop,
    handleImageError,
    savePhoto,
  } = useProfilePhotoCrop(draft, onSave)

  return (
    <Dialog.Root
      open
      disablePointerDismissal
      onOpenChange={(open) => {
        if (!open) onCancel()
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-white/50 backdrop-blur-[8px]" />
        <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-6">
          <Dialog.Popup
            render={<ModalContainer />}
            initialFocus={zoomRef}
            finalFocus={false}
            className="w-full max-w-[440px] rounded-[20px] border-0 p-8 text-center shadow-[0_14px_34px_rgba(0,0,0,0.22)] outline-none"
          >
            <Dialog.Title className="text-[22px]/7 font-bold">
              Crop your photo
            </Dialog.Title>
            <Dialog.Description className="mt-5 text-[13px]/4 text-[#5f5f6b]">
              For best results, use a PNG or JPG image at least 300 × 300px.
            </Dialog.Description>

            <div
              ref={stageRef}
              className="relative mt-5 aspect-square w-full overflow-hidden rounded-xl bg-[#f1f0ec]"
            >
              {diameter > 0 && (
                <Cropper
                  image={draft.url}
                  crop={crop}
                  zoom={zoom}
                  minZoom={1}
                  maxZoom={3}
                  aspect={1}
                  cropSize={{ width: diameter, height: diameter }}
                  cropShape="round"
                  objectFit="cover"
                  showGrid={false}
                  disableAutomaticStylesInjection
                  keyboardStep={4}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropAreaChange={trackCrop}
                  setImageRef={trackImage}
                  cropperProps={{
                    "aria-label": "Position photo using arrow keys",
                  }}
                  mediaProps={{
                    alt: "Photo to crop",
                    onError: handleImageError,
                  }}
                  style={{
                    cropAreaStyle: {
                      border: "2px solid white",
                      color: "rgba(0,0,0,0.35)",
                    },
                  }}
                />
              )}
            </div>

            <div className="mt-5 flex h-5 items-center gap-4 text-[#353241]">
              <ImageIcon aria-hidden="true" className="size-3.5 shrink-0" />
              <input
                ref={zoomRef}
                aria-label="Zoom photo"
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(event) => setZoom(event.currentTarget.valueAsNumber)}
                className="h-1 w-full min-w-0 cursor-pointer appearance-none rounded-full bg-[#e2e0e6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-moz-range-thumb]:size-[18px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#d9d9d9] [&::-webkit-slider-thumb]:size-[18px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#d9d9d9]"
              />
              <ImageIcon aria-hidden="true" className="size-[18px] shrink-0" />
            </div>

            {error && (
              <p role="alert" className="mt-3 text-xs text-input-error">
                {error}
              </p>
            )}

            <div className="mt-5 grid grid-cols-[minmax(0,1fr)_minmax(0,1.24fr)] gap-3">
              <Dialog.Close className="rounded-[8px] px-4 py-3 text-sm/6 font-medium text-[#5f5f6b] hover:bg-[#f5f5f5]">
                Cancel
              </Dialog.Close>
              <ActionButton
                disabled={isSaveDisabled}
                onClick={savePhoto}
                className="text-primary-foreground [--primary:var(--light-primary)] [--primary-foreground:var(--light-primary-foreground)] disabled:bg-primary disabled:text-primary-foreground"
              >
                Save Photo
              </ActionButton>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
