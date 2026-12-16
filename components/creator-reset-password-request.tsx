import { Dialog } from "@base-ui/react/dialog"

import { CreatorAccountHeader } from "@/components/creator-account-header"
import { ActionButton } from "@/components/ui/action-button"

type CreatorResetPasswordRequestProps = {
  email: string
  onBackToInbox: () => void
  onEditEmail: () => void
  onSendResetLink: () => void
}

export function CreatorResetPasswordRequest({
  email,
  onBackToInbox,
  onEditEmail,
  onSendResetLink,
}: CreatorResetPasswordRequestProps) {
  return (
    <div className="grid gap-6 text-left">
      <CreatorAccountHeader
        email={email}
        backLabel="Back to inbox"
        onBack={onBackToInbox}
        onEditEmail={onEditEmail}
      />

      <div>
        <Dialog.Title className="text-lg/7 font-medium">
          Reset your password
        </Dialog.Title>
        <Dialog.Description className="mt-1 text-base/6 text-[#5f5f6b]">
          We&apos;ll send a reset link to the email above.
        </Dialog.Description>
      </div>

      <ActionButton autoFocus onClick={onSendResetLink}>
        Send Reset Link
      </ActionButton>
    </div>
  )
}
