import { useEffect, useId, useState, type FormEvent } from "react"

export const verificationCodeLength = 6
const resendDelayInSeconds = 30

export function useCreatorOtpForm(phone: string, onSuccess: () => void) {
  const codeId = useId()
  const [code, setCode] = useState("")
  const [secondsLeft, setSecondsLeft] = useState(resendDelayInSeconds)
  const [resendAt, setResendAt] = useState(
    () => Date.now() + resendDelayInSeconds * 1000
  )
  const isCodeComplete = code.length === verificationCodeLength

  useEffect(() => {
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((resendAt - Date.now()) / 1000))
      setSecondsLeft(remaining)

      if (remaining === 0) {
        window.clearInterval(timer)
      }
    }, 1000)

    return () => window.clearInterval(timer)
  }, [resendAt])

  function resendCode() {
    if (secondsLeft > 0) {
      return
    }

    console.info("Creator sign-in code resend requested", {
      phone: `+91${phone}`,
    })
    setCode("")
    setSecondsLeft(resendDelayInSeconds)
    setResendAt(Date.now() + resendDelayInSeconds * 1000)
  }

  function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isCodeComplete) {
      console.info("Creator sign-in verification submitted", {
        phone: `+91${phone}`,
      })
      onSuccess()
    }
  }

  return {
    codeId,
    code,
    setCode,
    isCodeComplete,
    secondsLeft,
    resendCode,
    verifyCode,
  }
}
