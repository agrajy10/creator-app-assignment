import { haveSameWeeklyHours } from "./copy-weekly-hours"
import type { WeeklyHours } from "./weekly-hours-config"

export function hasWeeklyHoursChanges(
  current: WeeklyHours,
  saved: WeeklyHours
) {
  return Object.entries(current).some(
    ([day, slots]) => !haveSameWeeklyHours(slots, saved[day])
  )
}

export function mockSaveAvailability(hours: WeeklyHours) {
  return new Promise<WeeklyHours>((resolve) => {
    setTimeout(() => resolve(hours), 2_000)
  })
}
