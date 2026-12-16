import { useEffect, useRef, useState, type RefObject } from "react"
import type { Area } from "react-easy-crop"

import type { ProfilePhotoDraft } from "@/hooks/use-profile-photo-upload"
import { cropProfilePhoto } from "@/lib/crop-profile-photo"

export function useProfilePhotoCrop(
  draft: ProfilePhotoDraft,
  onSave: (draftUrl: string, photo: Blob) => void
) {
  const [stage, setStage] = useState<HTMLDivElement | null>(null)
  const zoomRef = useRef<HTMLInputElement>(null)
  const imageRef = useRef<RefObject<HTMLImageElement> | null>(null)
  const cropArea = useRef<Area | null>(null)
  const saving = useRef(false)
  const [diameter, setDiameter] = useState(0)
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [isReady, setReady] = useState(false)
  const [isSaving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!stage) {
      return
    }

    const observer = new ResizeObserver(([entry]) => {
      setDiameter(Math.round((entry.contentRect.width * 280) / 376))
    })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [stage])

  function trackImage(ref: RefObject<HTMLImageElement>) {
    imageRef.current = ref
  }

  function trackCrop(_percent: Area, pixels: Area) {
    cropArea.current = pixels
    setReady(pixels.width > 0 && pixels.height > 0)
  }

  function handleImageError() {
    setReady(false)
    setError("This image could not be opened. Choose another PNG or JPG.")
  }

  async function savePhoto() {
    const image = imageRef.current?.current
    const area = cropArea.current
    if (!isReady || !image || !area || saving.current) {
      return
    }

    saving.current = true
    setSaving(true)
    setError("")

    try {
      const cropped = await cropProfilePhoto(image, area, draft.format)
      onSave(draft.url, cropped)
    } catch {
      setError("We couldn't save your photo. Please try again.")
    } finally {
      saving.current = false
      setSaving(false)
    }
  }

  return {
    stageRef: setStage,
    zoomRef,
    diameter,
    crop,
    setCrop,
    zoom,
    setZoom,
    isSaveDisabled: !isReady || isSaving,
    error,
    trackImage,
    trackCrop,
    handleImageError,
    savePhoto,
  }
}
