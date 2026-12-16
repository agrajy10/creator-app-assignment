import { useState } from "react"

type SignInScreen = {
  step:
    | "email"
    | "phone"
    | "otp"
    | "password"
    | "recovery"
    | "reset-request"
    | "reset-email"
  email: string
  phone: string
  resetEmail: string
}

const initialScreen: SignInScreen = {
  step: "email",
  email: "",
  phone: "",
  resetEmail: "",
}

export function useCreatorSignInDialog() {
  const [screen, setScreen] = useState(initialScreen)

  function continueWithEmail(email: string) {
    setScreen((current) => {
      if (current.step === "reset-email") {
        return { ...current, step: "reset-request", resetEmail: email }
      }

      return { ...initialScreen, step: "password", email }
    })
  }

  function editEmail() {
    setScreen((current) => ({ ...current, step: "email" }))
  }

  function openPhoneSignIn(email: string) {
    setScreen((current) => ({ ...current, step: "phone", email }))
  }

  function continueWithPhone(phone: string) {
    console.info("Creator sign-in code requested", { phone: `+91${phone}` })
    setScreen((current) => ({ ...current, step: "otp", phone }))
  }

  function backToPhone() {
    setScreen((current) => ({ ...current, step: "phone" }))
  }

  function requestPasswordReset() {
    console.info("Creator password reset requested", { email: screen.email })
    setScreen((current) => ({ ...current, step: "recovery" }))
  }

  function openResetRequest() {
    setScreen((current) => ({
      ...current,
      step: "reset-request",
      resetEmail: current.email,
    }))
  }

  function editResetEmail() {
    setScreen((current) => ({ ...current, step: "reset-email" }))
  }

  function resendPasswordReset() {
    console.info("Creator password reset resend requested", {
      email: screen.resetEmail,
    })
    setScreen((current) => ({
      ...current,
      step: "recovery",
      email: current.resetEmail,
    }))
  }

  function backToInbox() {
    setScreen((current) => ({ ...current, step: "recovery" }))
  }

  function backToLogin() {
    setScreen((current) => ({ ...current, step: "password" }))
  }

  function handleOpenChange(open: boolean) {
    if (!open) {
      setScreen(initialScreen)
    }
  }

  return {
    screen,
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
  }
}
