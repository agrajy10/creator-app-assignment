import type { WeeklyTimeSlot } from "./weekly-hours-config"

export function haveSameWeeklyHours(
  first: readonly WeeklyTimeSlot[],
  second: readonly WeeklyTimeSlot[]
) {
  if (first.length !== second.length) return false

  const secondRanges = second.map(({ start, end }) => `${start}–${end}`).sort()

  return first
    .map(({ start, end }) => `${start}–${end}`)
    .sort()
    .every((range, index) => range === secondRanges[index])
}

export function copyWeeklyHours(
  weeklyHours: Record<string, readonly WeeklyTimeSlot[]>,
  source: string,
  destinations: readonly string[]
) {
  const sourceSlots = weeklyHours[source]
  if (!sourceSlots?.length || !destinations.length) return weeklyHours

  let updatedHours = weeklyHours

  for (const day of destinations) {
    const slots = updatedHours[day]
    if (day === source || !slots || haveSameWeeklyHours(sourceSlots, slots))
      continue

    if (updatedHours === weeklyHours) updatedHours = { ...weeklyHours }
    updatedHours[day] = [...sourceSlots]
  }

  return updatedHours
}
