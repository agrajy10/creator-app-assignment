import { useState, type FormEvent } from "react"

export function useCopyWeeklyHours(
  onCopy: (destinations: readonly string[]) => void,
  matchingDays: readonly string[]
) {
  const [open, setOpen] = useState(false)
  const [selectedDays, setSelectedDays] = useState<string[]>([])
  const destinations = selectedDays.filter((day) => !matchingDays.includes(day))

  function changeOpen(nextOpen: boolean) {
    if (nextOpen) setSelectedDays([])
    setOpen(nextOpen)
  }

  function toggleDestination(day: string, checked: boolean) {
    if (checked) {
      setSelectedDays((selected) => [...selected, day])
      return
    }

    setSelectedDays((selected) =>
      selected.filter((destination) => destination !== day)
    )
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!destinations.length) return

    onCopy(destinations)
    changeOpen(false)
  }

  return { open, destinations, changeOpen, toggleDestination, submit }
}
