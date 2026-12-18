import { useFormik } from "formik"
import { useState } from "react"
import { object, string } from "yup"

const passwordSchema = object({
  password: string().required("Please enter your password."),
})

export function useCreatorPasswordForm(email: string, onSuccess: () => void) {
  const [isPasswordVisible, setPasswordVisible] = useState(false)
  const { errors, getFieldProps, handleSubmit, isSubmitting, values } =
    useFormik({
      initialValues: { password: "" },
      validationSchema: passwordSchema,
      validateOnChange: false,
      validateOnBlur: false,
      onSubmit: (_, { setSubmitting }) => {
        console.info("Creator login submitted", {
          email,
          password: "[redacted]",
        })
        setSubmitting(false)
        onSuccess()
      },
    })

  function togglePasswordVisibility() {
    setPasswordVisible((visible) => !visible)
  }

  return {
    handleSubmit,
    passwordField: getFieldProps("password"),
    passwordError: errors.password,
    isLoginDisabled: values.password.length === 0 || isSubmitting,
    isPasswordVisible,
    togglePasswordVisibility,
  }
}
