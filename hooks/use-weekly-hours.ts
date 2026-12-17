import { useState } from "react"

import { copyWeeklyHours } from "@/lib/copy-weekly-hours"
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

  function copyHours(source: string, destinations: readonly string[]) {
    setWeeklyHours((hours) => copyWeeklyHours(hours, source, destinations))
    if (editingDay && destinations.includes(editingDay)) cancelEdit()
  }

  return {
    weeklyHours,
    editingDay,
    setEditingDay,
    cancelEdit,
    addSlot,
    copyHours,
  }
}
