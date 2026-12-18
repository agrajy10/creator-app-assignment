import { useState } from "react"

type Panel = "closed" | "details" | "closing-details" | "decline"

export function useBookingRequestPanels() {
  const [panel, setPanel] = useState<Panel>("closed")
  const [message, setMessage] = useState("")

  function changeDetailsOpen(open: boolean) {
    if (open) setPanel("details")
    else setPanel((current) => (current === "details" && "closed") || current)
  }

  function requestDecline() {
    setMessage("")
    setPanel("closing-details")
  }

  function finishDetailsTransition(open: boolean) {
    if (!open) {
      setPanel(
        (current) => (current === "closing-details" && "decline") || current
      )
    }
  }

  function closeDecline(open: boolean) {
    if (!open) setPanel("closed")
  }

  return {
    detailsOpen: panel === "details",
    declineOpen: panel === "decline",
    restoreDetailsFocus: panel !== "closing-details",
    message,
    setMessage,
    changeDetailsOpen,
    finishDetailsTransition,
    requestDecline,
    closeDecline,
  }
}
