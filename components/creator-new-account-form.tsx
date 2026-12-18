import { Dialog } from "@base-ui/react/dialog"
import { Eye, EyeOff } from "lucide-react"

import { CreatorAccountHeader } from "@/components/creator-account-header"
import { ActionButton } from "@/components/ui/action-button"
import { InputField } from "@/components/ui/input-field"
import {
  passwordRequirements,
  useCreatorNewAccountForm,
} from "@/hooks/use-creator-new-account-form"

type CreatorNewAccountFormProps = {
  email: string
  onBack: () => void
  onSuccess: () => void
}

export function CreatorNewAccountForm({
  email,
  onBack,
  onSuccess,
}: CreatorNewAccountFormProps) {
  const {
    handleSubmit,
    isCreateDisabled,
    isPasswordVisible,
    passwordError,
    passwordField,
    passwordHintId,
    togglePasswordVisibility,
  } = useCreatorNewAccountForm(onSuccess)

  let passwordType = "password"
  let visibilityLabel = "Show password"
  let VisibilityIcon = Eye

  if (isPasswordVisible) {
    passwordType = "text"
    visibilityLabel = "Hide password"
    VisibilityIcon = EyeOff
  }

  return (
    <div className="grid gap-6 text-left">
      <CreatorAccountHeader
        email={email}
        backLabel="Back to email"
        onBack={onBack}
        onEditEmail={onBack}
      />

      <div>
        <Dialog.Title className="text-lg/7 font-medium">
          Create a password
        </Dialog.Title>
        <Dialog.Description className="mt-1 text-base/6 text-[#5f5f6b]">
          You&apos;re creating a new Creators.app account.
        </Dialog.Description>
      </div>

      <form noValidate onSubmit={handleSubmit} className="grid gap-6">
        <input
          type="hidden"
          name="username"
          autoComplete="username"
          value={email}
        />

        <div>
          <div className="relative">
            <InputField
              {...passwordField}
              aria-label="Password"
              aria-describedby={(!passwordError && passwordHintId) || undefined}
              type={passwordType}
              autoComplete="new-password"
              autoFocus
              placeholder="Create a password"
              error={passwordError}
              className="pr-12"
            />
            <button
              type="button"
              aria-label={visibilityLabel}
              onClick={togglePasswordVisibility}
              className="absolute top-7 right-3 -translate-y-1/2 rounded p-1"
            >
              <VisibilityIcon aria-hidden="true" className="size-5" />
            </button>
          </div>

          {!passwordError && (
            <p id={passwordHintId} className="mt-3 text-xs/4 text-[#6c6c77]">
              {passwordRequirements}
            </p>
          )}
        </div>

        <ActionButton type="submit" disabled={isCreateDisabled}>
          Create Account
        </ActionButton>
      </form>
    </div>
  )
}
