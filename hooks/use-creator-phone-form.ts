import { useFormik } from "formik"
import { useId } from "react"
import { object, string } from "yup"

const phoneSchema = object({
  phone: string()
    .required()
    .matches(/^[0-9]{10}$/, "Enter a 10-digit mobile number."),
})

export function useCreatorPhoneForm(
  initialPhone: string,
  onContinue: (phone: string) => void
) {
  const phoneId = useId()
  const { errors, getFieldProps, handleSubmit, isSubmitting, values } =
    useFormik({
      initialValues: { phone: initialPhone },
      validationSchema: phoneSchema,
      validateOnBlur: false,
      validateOnChange: false,
      onSubmit: ({ phone }, { setSubmitting }) => {
        setSubmitting(false)
        onContinue(phone)
      },
    })

  return {
    phoneId,
    phoneField: getFieldProps("phone"),
    phoneError: errors.phone,
    isSendDisabled: values.phone.length === 0 || isSubmitting,
    handleSubmit,
  }
}
