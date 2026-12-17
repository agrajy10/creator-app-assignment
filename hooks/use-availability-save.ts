import { useState } from "react"

import { useToastManager } from "@/components/ui/toast"
import {
  hasWeeklyHoursChanges,
  mockSaveAvailability,
} from "@/lib/save-availability"
import type { WeeklyHours } from "@/lib/weekly-hours-config"

export function useAvailabilitySave(weeklyHours: WeeklyHours) {
  const toast = useToastManager()
  const [savedHours, setSavedHours] = useState(weeklyHours)
  const [isSaving, setIsSaving] = useState(false)
  const hasChanges = hasWeeklyHoursChanges(weeklyHours, savedHours)

  async function saveAvailability() {
    if (!hasChanges || isSaving) return

    toast.close()
    setIsSaving(true)
    const saved = await mockSaveAvailability(weeklyHours)
    setSavedHours(saved)
    setIsSaving(false)
    toast.add({
      type: "success",
      title: "Availability saved · Your booked calls stay as they are",
    })
  }

  return { hasChanges, isSaving, saveAvailability }
}
