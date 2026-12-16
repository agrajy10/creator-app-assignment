import type { Area } from "react-easy-crop"

export function cropProfilePhoto(
  image: HTMLImageElement,
  area: Area,
  format: "image/jpeg" | "image/png"
): Promise<Blob> {
  const size = Math.floor(Math.min(512, area.width, area.height))
  if (size < 1) {
    return Promise.reject(new Error("The crop is empty."))
  }

  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size

  return new Promise((resolve, reject) => {
    const context = canvas.getContext("2d")
    if (!context) {
      reject(new Error("Canvas is unavailable."))
      return
    }

    context.imageSmoothingQuality = "high"
    context.drawImage(
      image,
      area.x,
      area.y,
      area.width,
      area.height,
      0,
      0,
      size,
      size
    )
    canvas.toBlob(
      (blob) => {
        if (blob?.type === format) {
          resolve(blob)
          return
        }

        reject(new Error("The cropped image could not be encoded."))
      },
      format,
      0.9
    )
  })
}
