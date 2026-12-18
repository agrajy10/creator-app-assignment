import { useFormik } from "formik"
import { useId, useState } from "react"
import { object, string } from "yup"

export const passwordRequirements =
  "Use 8+ characters with a mix of letters, numbers & symbols."

const passwordSchema = object({
  password: string()
    .required(passwordRequirements)
    .test("password-requirements", passwordRequirements, (password) => {
      return (
        Array.from(password).length >= 8 &&
        /\p{L}/u.test(password) &&
        /\p{Nd}/u.test(password) &&
        /[\p{P}\p{S}]/u.test(password)
      )
    }),
})

export function useCreatorNewAccountForm(onSuccess: () => void) {
  const passwordHintId = useId()
  const [isPasswordVisible, setPasswordVisible] = useState(false)
  const { errors, getFieldProps, handleSubmit, isSubmitting, touched, values } =
    useFormik({
      initialValues: { password: "" },
      validationSchema: passwordSchema,
      validateOnBlur: false,
      onSubmit: async () => onSuccess(),
    })

  function togglePasswordVisibility() {
    setPasswordVisible((visible) => !visible)
  }

  return {
    handleSubmit,
    isCreateDisabled: isSubmitting || !passwordSchema.isValidSync(values),
    isPasswordVisible,
    passwordError: (touched.password && errors.password) || undefined,
    passwordField: getFieldProps("password"),
    passwordHintId,
    togglePasswordVisibility,
  }
}
