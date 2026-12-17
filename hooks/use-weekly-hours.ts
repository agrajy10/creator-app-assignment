import { useState } from "react"

import { copyWeeklyHours } from "@/lib/copy-weekly-hours"
import {
  defaultWeeklyHours,
  type WeeklyTimeSlot,
} from "@/lib/weekly-hours-config"
import { saveWeeklyTimeSlot } from "@/lib/weekly-time-options"

export function useWeeklyHours() {
  const [weeklyHours, setWeeklyHours] = useState(defaultWeeklyHours)
  const [edit, setEdit] = useState<{
    day: string
    slot?: WeeklyTimeSlot
  } | null>(null)

  function startEdit(day: string, slot?: WeeklyTimeSlot) {
    setEdit({ day, slot })
  }

  function cancelEdit() {
    setEdit(null)
  }

  function saveSlot(draft: WeeklyTimeSlot) {
    if (!edit) return

    const { day, slot } = edit
    setWeeklyHours((hours) => {
      const slots = hours[day]
      const nextSlots = saveWeeklyTimeSlot(slots, draft, slot)
      if (nextSlots === slots) return hours

      return { ...hours, [day]: nextSlots }
    })
    cancelEdit()
  }

  function copyHours(source: string, destinations: readonly string[]) {
    setWeeklyHours((hours) => copyWeeklyHours(hours, source, destinations))
    if (edit && destinations.includes(edit.day)) cancelEdit()
  }

  return {
    weeklyHours,
    edit,
    startEdit,
    cancelEdit,
    saveSlot,
    copyHours,
  }
}
