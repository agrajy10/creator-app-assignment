import { ActionButton } from "@/components/ui/action-button"
import { FieldLabel } from "@/components/ui/field-label"
import { InputField } from "@/components/ui/input-field"
import { useCreatorEmailForm } from "@/hooks/use-creator-email-form"

type CreatorEmailFormProps = {
  initialEmail: string
  onContinue: (email: string) => void
}

export function CreatorEmailForm({
  initialEmail,
  onContinue,
}: CreatorEmailFormProps) {
  const {
    emailId,
    emailField,
    emailError,
    isEmailEmpty,
    validateEmail,
    handleEmailKeyDown,
  } = useCreatorEmailForm(initialEmail, onContinue)

  return (
    <form
      noValidate
      onSubmit={(event) => event.preventDefault()}
      className="mx-auto mt-6 grid max-w-[462px] gap-6 text-left"
    >
      <FieldLabel htmlFor={emailId}>Email</FieldLabel>
      <InputField
        {...emailField}
        id={emailId}
        type="email"
        autoFocus
        autoComplete="email"
        placeholder="you@email.com"
        error={emailError}
        onKeyDown={handleEmailKeyDown}
      />
      <ActionButton
        type="button"
        disabled={isEmailEmpty}
        onClick={validateEmail}
      >
        Continue with Email
      </ActionButton>
    </form>
  )
}
