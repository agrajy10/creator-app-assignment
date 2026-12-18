"use client"

import { Dialog } from "@base-ui/react/dialog"
import Image from "next/image"

import { CreatorCheckInbox } from "@/components/creator-check-inbox"
import { CreatorEmailForm } from "@/components/creator-email-form"
import { CreatorNewAccountForm } from "@/components/creator-new-account-form"
import { CreatorOtpForm } from "@/components/creator-otp-form"
import { CreatorPasswordForm } from "@/components/creator-password-form"
import { CreatorPhoneForm } from "@/components/creator-phone-form"
import { CreatorProfileCompletionDialog } from "@/components/creator-profile-completion-dialog"
import { CreatorResetPasswordRequest } from "@/components/creator-reset-password-request"
import { ModalContainer } from "@/components/ui/modal-container"
import { SocialSignInButton } from "@/components/ui/social-sign-in-button"
import { useCreatorSignInDialog } from "@/hooks/use-creator-sign-in-dialog"
import { cn } from "@/lib/utils"

export function CreatorSignInDialog() {
  const {
    screen,
    setIntent,
    isAuthOpen,
    isOpeningProfile,
    isProfileOpen,
    completeAuthentication,
    finishAuthTransition,
    completeProfile,
    closeProfile,
    continueWithEmail,
    editEmail,
    openPhoneSignIn,
    continueWithPhone,
    backToPhone,
    requestPasswordReset,
    openResetRequest,
    editResetEmail,
    resendPasswordReset,
    backToInbox,
    backToLogin,
    handleOpenChange,
  } = useCreatorSignInDialog()
  const isEditingResetEmail = screen.step === "reset-email"
  const isPhoneScreen = screen.step === "phone"
  const isEmailScreen = screen.step === "email" || isEditingResetEmail
  const isEntryScreen = isEmailScreen || isPhoneScreen

  return (
    <>
      <Dialog.Root
        open={isAuthOpen}
        onOpenChange={handleOpenChange}
        onOpenChangeComplete={finishAuthTransition}
      >
        <div className="ml-auto flex items-center gap-6">
          <Dialog.Trigger
            className="text-black"
            onClick={() => setIntent("login")}
          >
            Sign In
          </Dialog.Trigger>
          <Dialog.Trigger
            className="h-[33px] w-[145px] rounded bg-[#1e1e1e] text-white"
            onClick={() => setIntent("signup")}
          >
            Join as a Creator
          </Dialog.Trigger>
        </div>

        <Dialog.Portal>
          <Dialog.Backdrop
            className={cn(
              "fixed inset-0 z-50",
              isEntryScreen && "bg-white/80 backdrop-blur-[2px]",
              !isEntryScreen && "bg-white/50 backdrop-blur-[8px]"
            )}
          />
          <Dialog.Viewport
            className={cn(
              "fixed inset-0 z-50 grid place-items-center overflow-y-auto p-6",
              screen.step === "recovery" && "pb-24",
              screen.step === "reset-request" && "pb-[136px]"
            )}
          >
            <Dialog.Popup
              render={<ModalContainer />}
              finalFocus={!isOpeningProfile}
              className={cn(
                "relative w-full max-w-[560px] text-center outline-none",
                isPhoneScreen && "pb-8"
              )}
            >
              {isEntryScreen && (
                <>
                  <Image
                    src="/brand-mark.png"
                    alt=""
                    width={72}
                    height={72}
                    className="mx-auto size-[72px] rounded-full object-cover"
                  />
                  <Dialog.Title className="mt-6 text-xl/7 font-semibold">
                    Welcome to Creators.app
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 text-base/6 text-[#5f5f6b]">
                    Please sign in or sign up below.
                  </Dialog.Description>

                  {isPhoneScreen && (
                    <CreatorPhoneForm
                      initialPhone={screen.phone}
                      onContinue={continueWithPhone}
                      onUseEmail={editEmail}
                    />
                  )}

                  {screen.step === "email" && (
                    <CreatorEmailForm
                      initialEmail={screen.email}
                      onContinue={continueWithEmail}
                      onUseMobileNumber={openPhoneSignIn}
                    />
                  )}

                  {isEditingResetEmail && (
                    <CreatorEmailForm
                      initialEmail={screen.resetEmail}
                      onContinue={continueWithEmail}
                    />
                  )}

                  {isEmailScreen && (
                    <>
                      <hr className="-mx-12 my-8 border-[#eae9e7]" />

                      <div className="mx-auto grid max-w-[462px] gap-3">
                        <SocialSignInButton provider="google" />
                        <SocialSignInButton provider="apple" />
                      </div>
                    </>
                  )}
                </>
              )}

              {screen.step === "otp" && (
                <CreatorOtpForm
                  phone={screen.phone}
                  onBack={backToPhone}
                  onSuccess={completeAuthentication}
                />
              )}

              {screen.step === "password" && (
                <CreatorPasswordForm
                  email={screen.email}
                  onBack={editEmail}
                  onForgotPassword={requestPasswordReset}
                  onSuccess={completeAuthentication}
                />
              )}

              {screen.step === "new-account" && (
                <CreatorNewAccountForm
                  email={screen.email}
                  onBack={editEmail}
                  onSuccess={completeAuthentication}
                />
              )}

              {screen.step === "recovery" && (
                <CreatorCheckInbox
                  email={screen.email}
                  onBackToLogin={backToLogin}
                  onEditEmail={editEmail}
                  onResend={openResetRequest}
                />
              )}

              {screen.step === "reset-request" && (
                <CreatorResetPasswordRequest
                  email={screen.resetEmail}
                  onBackToInbox={backToInbox}
                  onEditEmail={editResetEmail}
                  onSendResetLink={resendPasswordReset}
                />
              )}

              <Dialog.Close className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:right-4">
                Close
              </Dialog.Close>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
      {isProfileOpen && (
        <CreatorProfileCompletionDialog
          onComplete={completeProfile}
          onDismiss={closeProfile}
        />
      )}
    </>
  )
}
