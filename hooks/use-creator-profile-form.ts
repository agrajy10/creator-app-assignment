import { useFormik } from "formik"
import { useId, useRef, useState } from "react"
import { object, string } from "yup"

import { useProfilePhotoUpload } from "@/hooks/use-profile-photo-upload"

const profileSchema = object({
  firstName: string().trim().required("Enter your first name."),
  lastName: string().trim().required("Enter your last name."),
  username: string().trim().required("Choose a username."),
})

export function useCreatorProfileForm() {
  const formId = useId()
  const [isProfileOpen, setProfileOpen] = useState(true)
  const firstNameRef = useRef<HTMLInputElement>(null)
  const photoUpload = useProfilePhotoUpload()
  const form = useFormik({
    initialValues: { firstName: "", lastName: "", username: "" },
    validationSchema: profileSchema,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: () => Promise.resolve(),
  })

  function handleDialogOpenChange(open: boolean) {
    setProfileOpen(open)
    if (!open) {
      photoUpload.clearPhoto()
    }
  }

  return {
    isProfileOpen: isProfileOpen && !photoUpload.draft,
    formId,
    firstNameRef,
    photoUpload,
    handleDialogOpenChange,
    getFieldProps: form.getFieldProps,
    errors: form.errors,
    handleSubmit: form.handleSubmit,
    isContinueDisabled:
      form.isSubmitting ||
      photoUpload.isProcessing ||
      Boolean(photoUpload.error) ||
      !profileSchema.isValidSync(form.values),
    usernamePreview: form.values.username.trim() || "username",
  }
}
