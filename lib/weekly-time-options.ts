import { addMinutes, format, parseISO } from "date-fns"

import type { WeeklyTimeSlot } from "./weekly-hours-config"

const dayStart = parseISO("2000-01-01T00:00")
const halfHours = Array.from({ length: 49 }, (_, index) => {
  const time = addMinutes(dayStart, index * 30)

  return {
    value: (index === 48 && "24:00") || format(time, "HH:mm"),
    label: format(time, "h:mm a"),
  }
})

export const weeklyStartTimes = halfHours.slice(0, -1)
export const weeklyEndTimes = halfHours.slice(1)

export function isWeeklyTimeInUse(
  time: string,
  slots: readonly WeeklyTimeSlot[]
) {
  return slots.some(({ start, end }) => start <= time && time <= end)
}

export function canAddWeeklyTimeSlot(
  { start, end }: WeeklyTimeSlot,
  slots: readonly WeeklyTimeSlot[]
) {
  return (
    start < end && !slots.some((slot) => start <= slot.end && end >= slot.start)
  )
}

export function saveWeeklyTimeSlot(
  slots: readonly WeeklyTimeSlot[],
  draft: WeeklyTimeSlot,
  previous?: WeeklyTimeSlot
) {
  if (previous && !slots.includes(previous)) return slots

  const otherSlots = slots.filter((slot) => slot !== previous)
  if (!canAddWeeklyTimeSlot(draft, otherSlots)) return slots

  return [...otherSlots, draft].sort((first, second) =>
    first.start.localeCompare(second.start)
  )
}
