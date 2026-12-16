import { useFormik } from "formik"
import { useId } from "react"
import { object, string } from "yup"

const profileSchema = object({
  firstName: string().trim().required("Enter your first name."),
  lastName: string().trim().required("Enter your last name."),
  username: string().trim().required("Choose a username."),
})

export function useCreatorProfileForm() {
  const formId = useId()
  const form = useFormik({
    initialValues: { firstName: "", lastName: "", username: "" },
    validationSchema: profileSchema,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: () => Promise.resolve(),
  })

  return {
    formId,
    getFieldProps: form.getFieldProps,
    errors: form.errors,
    handleSubmit: form.handleSubmit,
    isContinueDisabled:
      form.isSubmitting || !profileSchema.isValidSync(form.values),
    usernamePreview: form.values.username.trim() || "username",
  }
}
