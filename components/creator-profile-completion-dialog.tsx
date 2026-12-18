"use client"

import { Dialog } from "@base-ui/react/dialog"
import type { RefObject } from "react"

import { ProfilePhotoCropDialog } from "@/components/profile-photo-crop-dialog"
import { ProfilePhotoUpload } from "@/components/profile-photo-upload"
import { ActionButton } from "@/components/ui/action-button"
import { FieldLabel } from "@/components/ui/field-label"
import { InputField } from "@/components/ui/input-field"
import { ModalContainer } from "@/components/ui/modal-container"
import { useCreatorProfileForm } from "@/hooks/use-creator-profile-form"

export function CreatorProfileCompletionDialog({
  onComplete,
  onDismiss,
}: {
  onComplete: () => void
  onDismiss: () => void
}) {
  const {
    isProfileOpen,
    formId,
    firstNameRef,
    photoUpload,
    handleDialogOpenChange,
    getFieldProps,
    errors,
    handleSubmit,
    isContinueDisabled,
    usernamePreview,
  } = useCreatorProfileForm(onComplete, onDismiss)
  const firstNameId = `${formId}-first-name`
  const lastNameId = `${formId}-last-name`
  const usernameId = `${formId}-username`
  const profileUrlId = `${formId}-profile-url`
  let initialFocus: RefObject<HTMLElement | null> = firstNameRef
  if (photoUpload.restorePickerFocus) {
    initialFocus = photoUpload.pickerRef
  }

  return (
    <>
      <Dialog.Root open={isProfileOpen} onOpenChange={handleDialogOpenChange}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-white/50 backdrop-blur-[8px]" />
          <Dialog.Viewport className="fixed inset-0 z-50 grid content-start justify-items-center overflow-y-auto px-6 pt-[max(24px,calc(50dvh_-_258px))] pb-6">
            <Dialog.Popup
              render={<ModalContainer />}
              initialFocus={initialFocus}
              finalFocus={!photoUpload.draft}
              className="relative w-full max-w-[440px] rounded-[16px] px-10 text-center outline-none"
            >
              <Dialog.Title className="text-[28px]/[34px] font-bold">
                Complete your profile
              </Dialog.Title>
              <Dialog.Description className="mt-6 text-sm/5 text-[#5f5f6b]">
                This is how fans will see you.
              </Dialog.Description>

              <form
                noValidate
                onSubmit={handleSubmit}
                className="mt-6 grid gap-6 text-left"
              >
                <ProfilePhotoUpload upload={photoUpload} />

                <div className="grid grid-cols-2 gap-3">
                  <div className="grid min-w-0 gap-1">
                    <FieldLabel
                      htmlFor={firstNameId}
                      className="text-sm/4 font-medium text-[#5f5f6b]"
                    >
                      First Name
                    </FieldLabel>
                    <InputField
                      {...getFieldProps("firstName")}
                      id={firstNameId}
                      ref={firstNameRef}
                      autoComplete="given-name"
                      placeholder="First name"
                      error={errors.firstName}
                    />
                  </div>
                  <div className="grid min-w-0 gap-1">
                    <FieldLabel
                      htmlFor={lastNameId}
                      className="text-sm/4 font-medium text-[#5f5f6b]"
                    >
                      Last Name
                    </FieldLabel>
                    <InputField
                      {...getFieldProps("lastName")}
                      id={lastNameId}
                      autoComplete="family-name"
                      placeholder="Last name"
                      error={errors.lastName}
                    />
                  </div>
                </div>

                <div className="grid gap-1">
                  <FieldLabel
                    htmlFor={usernameId}
                    className="text-sm/4 font-medium text-[#5f5f6b]"
                  >
                    Username
                  </FieldLabel>
                  <InputField
                    {...getFieldProps("username")}
                    id={usernameId}
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    aria-describedby={profileUrlId}
                    placeholder="Choose a username"
                    error={errors.username}
                  />
                </div>

                <p
                  id={profileUrlId}
                  className="text-center text-xs/4 break-all text-[#6c6c77]"
                >
                  creators.app/{encodeURIComponent(usernamePreview)}
                </p>

                <ActionButton
                  type="submit"
                  disabled={isContinueDisabled}
                  className="bg-[#171717] font-medium hover:bg-[#171717]/80"
                >
                  Continue
                </ActionButton>
              </form>

              <Dialog.Close className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:right-4">
                Close
              </Dialog.Close>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
      {photoUpload.draft && (
        <ProfilePhotoCropDialog
          key={photoUpload.draft.url}
          draft={photoUpload.draft}
          onCancel={photoUpload.cancelCrop}
          onSave={photoUpload.saveCrop}
        />
      )}
    </>
  )
}
