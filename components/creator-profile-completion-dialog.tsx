"use client"

import { Dialog } from "@base-ui/react/dialog"

import { ActionButton } from "@/components/ui/action-button"
import { FieldLabel } from "@/components/ui/field-label"
import { InputField } from "@/components/ui/input-field"
import { ModalContainer } from "@/components/ui/modal-container"
import { useCreatorProfileForm } from "@/hooks/use-creator-profile-form"

export function CreatorProfileCompletionDialog() {
  const {
    formId,
    getFieldProps,
    errors,
    handleSubmit,
    isContinueDisabled,
    usernamePreview,
  } = useCreatorProfileForm()
  const firstNameId = `${formId}-first-name`
  const lastNameId = `${formId}-last-name`
  const usernameId = `${formId}-username`
  const profileUrlId = `${formId}-profile-url`

  return (
    <Dialog.Root defaultOpen>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-white/50 backdrop-blur-[8px]" />
        <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-6">
          <Dialog.Popup
            render={<ModalContainer />}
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
                className="font-medium"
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
  )
}
