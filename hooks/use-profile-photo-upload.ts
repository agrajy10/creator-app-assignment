import { useEffect, useRef, useState } from "react"
import {
  ErrorCode,
  useDropzone,
  type FileError,
  type FileRejection,
} from "react-dropzone"

const maxPhotoBytes = 5_000_000
const acceptedPhotoTypes = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
}
const jpegSignature = [0xff, 0xd8, 0xff]
const photoSignatures = new Map<string, number[]>([
  [".jpg", jpegSignature],
  [".jpeg", jpegSignature],
  [".png", [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]],
])
const invalidPhoto: FileError = {
  code: ErrorCode.FileInvalidType,
  message: "Invalid file type. Please use a PNG or JPG under 5MB.",
}

export type ProfilePhotoDraft = {
  url: string
  format: "image/jpeg" | "image/png"
}

async function validatePhoto(file: File): Promise<FileError | null> {
  if (file.size > maxPhotoBytes) {
    return null
  }

  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase()
  const signature = photoSignatures.get(extension)
  if (!signature) {
    return invalidPhoto
  }

  const header = new Uint8Array(
    await file.slice(0, signature.length).arrayBuffer()
  )
  if (signature.every((byte, index) => byte === header[index])) {
    return null
  }

  return invalidPhoto
}

export function useProfilePhotoUpload() {
  const [draft, setDraft] = useState<ProfilePhotoDraft | null>(null)
  const [previewUrl, setPreviewUrl] = useState("")
  const [error, setError] = useState("")
  const [restorePickerFocus, setRestorePickerFocus] = useState(false)
  const pickerRef = useRef<HTMLButtonElement>(null)
  const currentDraft = useRef("")
  const currentPreview = useRef("")

  useEffect(() => {
    return () => {
      if (currentDraft.current) {
        URL.revokeObjectURL(currentDraft.current)
        currentDraft.current = ""
      }
      if (currentPreview.current) {
        URL.revokeObjectURL(currentPreview.current)
        currentPreview.current = ""
      }
    }
  }, [])

  function replacePreview(url: string) {
    if (currentPreview.current) {
      URL.revokeObjectURL(currentPreview.current)
    }

    currentPreview.current = url
    setPreviewUrl(url)
  }

  function releaseDraft() {
    if (currentDraft.current) {
      URL.revokeObjectURL(currentDraft.current)
      currentDraft.current = ""
    }

    setDraft(null)
  }

  function cancelCrop() {
    setRestorePickerFocus(true)
    releaseDraft()
  }

  function saveCrop(draftUrl: string, photo: Blob) {
    if (currentDraft.current !== draftUrl) {
      return
    }

    replacePreview(URL.createObjectURL(photo))
    setError("")
    cancelCrop()
  }

  function handleDrop(files: File[], rejections: FileRejection[]) {
    const rejection = rejections[0]
    if (rejection) {
      const codes = rejection.errors.map(({ code }) => code)
      if (codes.includes(ErrorCode.FileTooLarge)) {
        setError("This file is too large. Please use a PNG or JPG under 5MB.")
        return
      }

      if (codes.includes(ErrorCode.TooManyFiles)) {
        setError("Choose one profile photo at a time.")
        return
      }

      setError(invalidPhoto.message)
      return
    }

    const file = files[0]
    if (file) {
      let format: ProfilePhotoDraft["format"] = "image/jpeg"
      if (/\.png$/i.test(file.name)) {
        format = "image/png"
      }

      releaseDraft()
      const url = URL.createObjectURL(file)
      currentDraft.current = url
      setDraft({ url, format })
      setError("")
    }
  }

  function handlePreviewError() {
    if (previewUrl === currentPreview.current) {
      replacePreview("")
      setError(
        "This image could not be opened. Please use a PNG or JPG under 5MB."
      )
    }
  }

  const {
    clearFiles,
    getRootProps,
    getInputProps,
    open,
    isDragActive,
    isProcessing,
  } = useDropzone({
    accept: acceptedPhotoTypes,
    maxSize: maxPhotoBytes,
    multiple: false,
    noClick: true,
    noKeyboard: true,
    validator: validatePhoto,
    onDrop: handleDrop,
    onError: () =>
      setError("This file could not be read. Please try another image."),
  })

  function clearPhoto() {
    clearFiles()
    releaseDraft()
    replacePreview("")
    setError("")
    setRestorePickerFocus(false)
  }

  return {
    clearPhoto,
    draft,
    cancelCrop,
    saveCrop,
    pickerRef,
    restorePickerFocus,
    getRootProps,
    getInputProps,
    open,
    isDragActive,
    isProcessing,
    previewUrl,
    error,
    handlePreviewError,
  }
}
