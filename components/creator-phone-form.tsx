import { CreatorSignInMethodSwitch } from "@/components/creator-sign-in-method-switch"
import { ActionButton } from "@/components/ui/action-button"
import { FieldLabel } from "@/components/ui/field-label"
import { InputField } from "@/components/ui/input-field"
import { useCreatorPhoneForm } from "@/hooks/use-creator-phone-form"

type CreatorPhoneFormProps = {
  initialPhone: string
  onContinue: (phone: string) => void
  onUseEmail: () => void
}

export function CreatorPhoneForm({
  initialPhone,
  onContinue,
  onUseEmail,
}: CreatorPhoneFormProps) {
  const { phoneId, phoneField, phoneError, isSendDisabled, handleSubmit } =
    useCreatorPhoneForm(initialPhone, onContinue)
  const countryCodeId = `${phoneId}-country-code`

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="mx-auto mt-6 grid max-w-[462px] gap-6 text-left"
    >
      <div className="flex items-center justify-between gap-4">
        <FieldLabel htmlFor={phoneId}>Mobile number</FieldLabel>
        <CreatorSignInMethodSwitch method="email" onClick={onUseEmail} />
      </div>

      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-7 left-4 -translate-y-1/2 text-base/6 text-[#6c6c77]"
        >
          +91
        </span>
        <span id={countryCodeId} hidden>
          Country code +91
        </span>
        <InputField
          {...phoneField}
          id={phoneId}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          aria-describedby={countryCodeId}
          autoFocus
          placeholder="00000 00000"
          error={phoneError}
          className="pl-[45px]"
        />
      </div>

      <ActionButton type="submit" disabled={isSendDisabled}>
        Send Code
      </ActionButton>
    </form>
  )
}
