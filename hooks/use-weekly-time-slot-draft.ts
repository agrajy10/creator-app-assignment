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
  onAdd: (slot: WeeklyTimeSlot) => void
) {
  const [start, setStart] = useState<string | null>(null)
  const [end, setEnd] = useState<string | null>(null)

  const canSubmit = Boolean(
    start && end && canAddWeeklyTimeSlot({ start, end }, slots)
  )
  const startOptions = weeklyStartTimes.map((option) => {
    const inUse = isWeeklyTimeInUse(option.value, slots)
    return { ...option, inUse, disabled: inUse }
  })
  const endOptions = weeklyEndTimes.map((option) => {
    const inUse = isWeeklyTimeInUse(option.value, slots)
    return {
      ...option,
      inUse,
      disabled:
        inUse ||
        Boolean(
          start && !canAddWeeklyTimeSlot({ start, end: option.value }, slots)
        ),
    }
  })

  function changeStart(value: string | null) {
    setStart(value)
    if (value && end && !canAddWeeklyTimeSlot({ start: value, end }, slots)) {
      setEnd(null)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (start && end && canSubmit) onAdd({ start, end })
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
