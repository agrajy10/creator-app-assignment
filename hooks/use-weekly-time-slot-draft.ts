import { useState, type FormEvent } from "react"

import type { WeeklyTimeSlot } from "@/lib/weekly-hours-config"
import {
  canAddWeeklyTimeSlot,
  isWeeklyTimeInUse,
  weeklyEndTimes,
  weeklyStartTimes,
} from "@/lib/weekly-time-options"

export function useWeeklyTimeSlotDraft(
  slots: readonly WeeklyTimeSlot[],
  onSave: (slot: WeeklyTimeSlot) => void,
  initialSlot?: WeeklyTimeSlot
) {
  const [start, setStart] = useState<string | null>(initialSlot?.start ?? null)
  const [end, setEnd] = useState<string | null>(initialSlot?.end ?? null)
  const otherSlots = slots.filter((slot) => slot !== initialSlot)

  const canSubmit = Boolean(
    start && end && canAddWeeklyTimeSlot({ start, end }, otherSlots)
  )
  const startOptions = weeklyStartTimes.map((option) => {
    const inUse = isWeeklyTimeInUse(option.value, otherSlots)
    return { ...option, inUse, disabled: inUse }
  })
  const endOptions = weeklyEndTimes.map((option) => {
    const inUse = isWeeklyTimeInUse(option.value, otherSlots)
    return {
      ...option,
      inUse,
      disabled:
        inUse ||
        Boolean(
          start &&
          !canAddWeeklyTimeSlot({ start, end: option.value }, otherSlots)
        ),
    }
  })

  function changeStart(value: string | null) {
    setStart(value)
    if (
      value &&
      end &&
      !canAddWeeklyTimeSlot({ start: value, end }, otherSlots)
    ) {
      setEnd(null)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (start && end && canSubmit) onSave({ start, end })
  }

  return {
    start,
    end,
    startOptions,
    endOptions,
    canSubmit,
    changeStart,
    setEnd,
    submit,
  }
}
