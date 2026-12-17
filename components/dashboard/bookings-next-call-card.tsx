import { format, parseISO } from "date-fns"

import { Button } from "@/components/ui/button"
import { SettingsCard } from "@/components/ui/settings-card"
import type { BookingCall } from "@/lib/bookings-dashboard-config"

export function BookingsNextCallCard({ call }: { call: BookingCall }) {
  const startTime = parseISO(`${call.date}T${call.start}`)
  const firstName = call.name.split(" ")[0]

  return (
    <SettingsCard
      aria-labelledby="next-call-heading"
      className="space-y-3.5 border-0 bg-[#18171c] text-[#cbc9d4]"
    >
      <div className="flex items-center justify-between gap-3 font-medium">
        <h2
          id="next-call-heading"
          className="rounded-full bg-[#2d2b34] px-2.5 py-1 text-[11px]/3.5"
        >
          Next call
        </h2>
        {call.startsInMinutes !== undefined && (
          <p>in {call.startsInMinutes} min</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-[#2d2b34] text-[15px] font-semibold text-white"
        >
          {call.name[0]}
        </span>
        <div className="grid gap-1">
          <h3 className="text-[15px]/5 font-semibold text-white">
            {call.name}
          </h3>
          <p>
            Today · {format(startTime, "h:mm a")} · {call.mode} ·{" "}
            {call.duration} min
          </p>
        </div>
      </div>
      <Button
        type="button"
        size="auto"
        className="w-full rounded-[10px] bg-white px-3.5 py-2 text-[13px]/4.5 font-semibold text-[#18171c] hover:bg-[#f3f4f7]"
      >
        Join call
      </Button>
      <p className="text-[11px]/4 text-[#a09faa]">
        Check your camera and mic in the lobby before {firstName} joins.
      </p>
    </SettingsCard>
  )
}
