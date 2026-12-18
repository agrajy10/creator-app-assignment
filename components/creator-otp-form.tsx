import { Dialog } from "@base-ui/react/dialog"
import { OTPField } from "@base-ui/react/otp-field"
import { ArrowLeft } from "lucide-react"

import { ActionButton } from "@/components/ui/action-button"
import { FieldLabel } from "@/components/ui/field-label"
import {
  useCreatorOtpForm,
  verificationCodeLength,
} from "@/hooks/use-creator-otp-form"

const codeInputClass =
  "size-14 min-w-0 rounded-[8px] border border-[#e2e0e6] bg-white text-center text-xl font-semibold text-[#353241]"

type CreatorOtpFormProps = {
  phone: string
  onBack: () => void
  onSuccess: () => void
}

export function CreatorOtpForm({
  phone,
  onBack,
  onSuccess,
}: CreatorOtpFormProps) {
  const {
    codeId,
    code,
    setCode,
    isCodeComplete,
    secondsLeft,
    resendCode,
    verifyCode,
  } = useCreatorOtpForm(phone, onSuccess)
  const formattedPhone = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`

  return (
    <div className="grid gap-6 text-left">
      <button
        type="button"
        aria-label="Back to mobile number"
        onClick={onBack}
        className="w-fit rounded text-[#5f5f6b]"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
      </button>

      <div>
        <Dialog.Title className="text-lg/7 font-medium">
          Enter verification code
        </Dialog.Title>
        <Dialog.Description className="mt-1 text-base/6 text-[#5f5f6b]">
          We sent a 6-digit code to {formattedPhone}.
        </Dialog.Description>
      </div>

      <form onSubmit={verifyCode} className="grid gap-6">
        <FieldLabel htmlFor={codeId} className="sr-only">
          Verification code
        </FieldLabel>
        <OTPField.Root
          id={codeId}
          name="code"
          length={verificationCodeLength}
          value={code}
          onValueChange={setCode}
          className="flex justify-between gap-2"
        >
          <OTPField.Input autoFocus className={codeInputClass} />
          {Array.from({ length: verificationCodeLength - 1 }, (_, index) => (
            <OTPField.Input
              key={index}
              aria-label={`Digit ${index + 2} of ${verificationCodeLength}`}
              className={codeInputClass}
            />
          ))}
        </OTPField.Root>

        <p className="text-center text-xs/4 text-[#5f5f6b]">
          Didn&apos;t get a code?{" "}
          {secondsLeft > 0 && (
            <span className="text-[#353241]">
              Resend in 00:{String(secondsLeft).padStart(2, "0")}
            </span>
          )}
          {secondsLeft === 0 && (
            <button
              type="button"
              onClick={resendCode}
              className="rounded text-[#353241] hover:underline"
            >
              Resend code
            </button>
          )}
        </p>

        <ActionButton type="submit" disabled={!isCodeComplete}>
          Verify
        </ActionButton>
      </form>
    </div>
  )
}
