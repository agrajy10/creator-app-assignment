import { useState } from "react"

import {
  defaultWeeklyHours,
  type WeeklyTimeSlot,
} from "@/lib/weekly-hours-config"
import { canAddWeeklyTimeSlot } from "@/lib/weekly-time-options"

export function useWeeklyHours() {
  const [weeklyHours, setWeeklyHours] = useState(defaultWeeklyHours)
  const [editingDay, setEditingDay] = useState<string | null>(null)

  function cancelEdit() {
    setEditingDay(null)
  }

  function addSlot(day: string, slot: WeeklyTimeSlot) {
    setWeeklyHours((hours) => {
      const slots = hours[day]
      if (!canAddWeeklyTimeSlot(slot, slots)) return hours

      return {
        ...hours,
        [day]: [...slots, slot].sort((first, second) =>
          first.start.localeCompare(second.start)
        ),
      }
    })
    cancelEdit()
  }

  return { weeklyHours, editingDay, setEditingDay, cancelEdit, addSlot }
}
