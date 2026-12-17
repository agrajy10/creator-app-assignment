import { useState } from "react"

import { Calendar } from "@/components/ui/calendar"

export function AvailabilityCalendar() {
  const [today] = useState(() => new Date())

  return (
    <Calendar
      today={today}
      defaultMonth={today}
      weekStartsOn={1}
      showOutsideDays={false}
      disableNavigation
      disabled={{ before: today }}
      className="rounded-xl border border-[#e3e0db] p-4"
      classNames={{
        root: "w-full",
        month: "flex w-full flex-col gap-2",
        caption_label: "text-sm/5 font-semibold text-[#18171c]",
        weekdays: "grid grid-cols-7",
        weekday: "pb-2 text-center text-[11px]/4 font-medium text-[#747585]",
        week: "grid w-full grid-cols-7",
        day: "grid h-[42px] place-items-center text-[13px]/4",
        today: "font-semibold",
        disabled: "text-[#a19fac]",
      }}
    />
  )
}
