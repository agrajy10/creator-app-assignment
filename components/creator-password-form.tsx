import { Dialog } from "@base-ui/react/dialog"
import { Eye, EyeOff } from "lucide-react"

import { CreatorAccountHeader } from "@/components/creator-account-header"
import { ActionButton } from "@/components/ui/action-button"
import { InputField } from "@/components/ui/input-field"
import { useCreatorPasswordForm } from "@/hooks/use-creator-password-form"

type CreatorPasswordFormProps = {
  email: string
  onBack: () => void
  onForgotPassword: () => void
  onSuccess: () => void
}

export function CreatorPasswordForm({
  email,
  onBack,
  onForgotPassword,
  onSuccess,
}: CreatorPasswordFormProps) {
  const {
    handleSubmit,
    passwordField,
    passwordError,
    isLoginDisabled,
    isPasswordVisible,
    togglePasswordVisibility,
  } = useCreatorPasswordForm(email, onSuccess)
  let VisibilityIcon = Eye
  let passwordType = "password"
  let visibilityLabel = "Show password"
  if (isPasswordVisible) {
    VisibilityIcon = EyeOff
    passwordType = "text"
    visibilityLabel = "Hide password"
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
          Enter your password
        </Dialog.Title>
        <Dialog.Description className="mt-1 text-base/6 text-[#5f5f6b]">
          Welcome back! Enter your password to continue.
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
              type={passwordType}
              autoComplete="current-password"
              autoFocus
              placeholder="Enter your password"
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
          <button
            type="button"
            onClick={onForgotPassword}
            className="mt-2 ml-auto block rounded text-base/6 font-semibold text-[#18181b] hover:underline"
          >
            Forgot password?
          </button>
        </div>

        <ActionButton type="submit" disabled={isLoginDisabled}>
          Log In
        </ActionButton>
      </form>
    </div>
  )
}
