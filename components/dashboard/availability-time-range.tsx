import { format, parseISO } from "date-fns"

import type { WeeklyTimeSlot } from "@/lib/weekly-hours-config"

export function AvailabilityTimeRange({ start, end }: WeeklyTimeSlot) {
  const startTime = parseISO(`2000-01-01T${start}`)
  const endTime = parseISO(`2000-01-01T${end}`)
  const startPeriod = format(startTime, "a")
  const endPeriod = format(endTime, "a")

  return (
    <>
      {format(startTime, "h:mm")}
      {startPeriod !== endPeriod && ` ${startPeriod}`}
      {" – "}
      {format(endTime, "h:mm a")}
    </>
  )
}
