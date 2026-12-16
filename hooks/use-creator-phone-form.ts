import { useFormik } from "formik"
import { useId } from "react"
import { object, string } from "yup"

const phoneSchema = object({
  phone: string()
    .required()
    .matches(/^[0-9]{10}$/, "Enter a 10-digit mobile number."),
})

export function useCreatorPhoneForm() {
  const phoneId = useId()
  const { errors, getFieldProps, handleSubmit, isSubmitting, values } =
    useFormik({
      initialValues: { phone: "" },
      validationSchema: phoneSchema,
      validateOnBlur: false,
      validateOnChange: false,
      onSubmit: ({ phone }, { setSubmitting }) => {
        console.info("Creator sign-in code requested", { phone: `+91${phone}` })
        setSubmitting(false)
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
