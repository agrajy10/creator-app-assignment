import { Dialog } from "@base-ui/react/dialog"

import { CreatorAccountHeader } from "@/components/creator-account-header"
import { ActionButton } from "@/components/ui/action-button"

type CreatorCheckInboxProps = {
  email: string
  onBackToLogin: () => void
  onEditEmail: () => void
  onResend: () => void
}

export function CreatorCheckInbox({
  email,
  onBackToLogin,
  onEditEmail,
  onResend,
}: CreatorCheckInboxProps) {
  return (
    <div className="grid gap-6 text-left">
      <CreatorAccountHeader
        email={email}
        backLabel="Back to password"
        onBack={onBackToLogin}
        onEditEmail={onEditEmail}
      />

      <div>
        <Dialog.Title className="text-lg/7 font-medium">
          Check your inbox
        </Dialog.Title>
        <Dialog.Description className="mt-1 text-base/6 break-words text-[#5f5f6b]">
          We&apos;ve sent a password reset link to {email}.
        </Dialog.Description>
      </div>

      <ActionButton autoFocus onClick={onBackToLogin}>
        Back to Log In
      </ActionButton>

      <p className="text-sm/4 text-[#6c6c77]">
        Didn&apos;t get it?{" "}
        <button
          type="button"
          onClick={onResend}
          className="rounded hover:underline"
        >
          Resend link
        </button>
      </p>
    </div>
  )
}
