import { useFormik } from "formik"
import { useId, useRef, useState } from "react"
import { object, string } from "yup"

import { useProfilePhotoUpload } from "@/hooks/use-profile-photo-upload"

const profileSchema = object({
  firstName: string().trim().required("Enter your first name."),
  lastName: string().trim().required("Enter your last name."),
  username: string().trim().required("Choose a username."),
})

export function useCreatorProfileForm(
  onComplete: () => void,
  onDismiss: () => void
) {
  const formId = useId()
  const [isProfileOpen, setProfileOpen] = useState(true)
  const firstNameRef = useRef<HTMLInputElement>(null)
  const photoUpload = useProfilePhotoUpload()
  const isPhotoReady =
    Boolean(photoUpload.previewUrl) &&
    !photoUpload.draft &&
    !photoUpload.isProcessing &&
    !photoUpload.error
  const form = useFormik({
    initialValues: { firstName: "", lastName: "", username: "" },
    validationSchema: profileSchema,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async () => {
      if (!isPhotoReady) {
        photoUpload.pickerRef.current?.focus()
        return
      }

      onComplete()
    },
  })

  function handleDialogOpenChange(open: boolean) {
    setProfileOpen(open)
    if (!open) {
      photoUpload.clearPhoto()
      onDismiss()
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
      !isPhotoReady ||
      !profileSchema.isValidSync(form.values),
    usernamePreview: form.values.username.trim() || "username",
  }
}
