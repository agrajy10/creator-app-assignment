import { useFormik } from "formik"
import { useId, type KeyboardEvent } from "react"
import { object, string } from "yup"

const emailSchema = object({
  email: string()
    .trim()
    .required("Please enter your email address.")
    .email("Please enter a valid email address."),
})

export function useCreatorEmailForm(
  initialEmail: string,
  onContinue: (email: string) => void
) {
  const emailId = useId()
  const { errors, getFieldProps, validateForm, values } = useFormik({
    initialValues: { email: initialEmail },
    validationSchema: emailSchema,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: () => Promise.resolve(),
  })
  const isEmailEmpty = values.email.length === 0

  async function validateEmail() {
    if (isEmailEmpty) {
      return
    }

    const validationErrors = await validateForm()
    if (!validationErrors.email) {
      onContinue(values.email.trim())
    }
  }

  function handleEmailKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault()
      void validateEmail()
    }
  }

  return {
    emailId,
    emailField: getFieldProps("email"),
    emailError: errors.email,
    isEmailEmpty,
    validateEmail,
    handleEmailKeyDown,
  }
}
