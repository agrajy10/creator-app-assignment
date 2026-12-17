import { format, parseISO } from "date-fns"
import { Clock, Ellipsis, Phone, Video } from "lucide-react"

import { AvailabilityTimeRange } from "@/components/dashboard/availability-time-range"
import { Button } from "@/components/ui/button"
import {
  bookingPriceFormat,
  type BookingCall,
} from "@/lib/bookings-dashboard-config"
import { cn } from "@/lib/utils"

export function BookingsUpcomingCard({
  calls,
}: {
  calls: readonly BookingCall[]
}) {
  return (
    <ul className="divide-y divide-[#dedde4] overflow-hidden rounded-[14px] border border-[#dedde4] bg-white">
      {calls.map((call) => {
        const date = parseISO(call.date)
        const ModeIcon = { Video, Voice: Phone }[call.mode]
        const joinWindowOpen = call.startsInMinutes !== undefined

        return (
          <li
            key={call.id}
            className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4"
          >
            <div
              className={cn(
                "grid min-w-14 shrink-0 justify-items-center gap-0.5 rounded-[10px] bg-[#f3f4f7] px-2.5 py-2 text-[#18171c]",
                joinWindowOpen && "bg-[#18171c] text-white"
              )}
            >
              <span
                className={cn(
                  "text-[10px]/4 font-semibold text-[#747585] uppercase",
                  joinWindowOpen && "text-[#cbc9d4]"
                )}
              >
                {(joinWindowOpen && "Today") || format(date, "EEE")}
              </span>
              <span className="text-lg/6 font-semibold">
                {format(date, "d")}
              </span>
            </div>
            <div className="flex min-w-0 flex-1 items-start gap-2">
              <span
                aria-hidden="true"
                className="grid size-6 shrink-0 place-items-center rounded-full bg-[#f3f4f7] text-[13px] font-semibold text-[#353241]"
              >
                {call.name[0]}
              </span>
              <div className="grid gap-1">
                <h3 className="text-sm/5 font-semibold">{call.name}</h3>
                <p className="flex items-center gap-1.5 text-[13px]/4.5 text-[#5c5d6a]">
                  <ModeIcon
                    aria-hidden="true"
                    className="size-3.5 shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>
                    <AvailabilityTimeRange start={call.start} end={call.end} />{" "}
                    · {call.mode} · {call.duration} min ·{" "}
                    {bookingPriceFormat.format(call.price)}
                  </span>
                </p>
              </div>
            </div>
            <div className="ml-auto flex flex-wrap items-center gap-4">
              {joinWindowOpen && (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f7ee] px-2.5 py-1.5 text-xs/4 font-medium text-[#237d57]">
                    <Clock
                      aria-hidden="true"
                      className="size-3"
                      strokeWidth={1.5}
                    />{" "}
                    Starts in {call.startsInMinutes} min
                  </span>
                  <Button
                    type="button"
                    size="auto"
                    className="gap-2 rounded-[10px] bg-[#18171c] px-3.5 py-2 text-[13px]/4.5 font-semibold text-white hover:bg-[#302e36]"
                  >
                    <ModeIcon
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={1.5}
                    />{" "}
                    Join
                  </Button>
                </>
              )}
              {!joinWindowOpen && (
                <Button
                  type="button"
                  size="auto"
                  variant="outline"
                  className="rounded-[10px] border-[#dedde4] px-3.5 py-2 text-[13px]/4.5 font-semibold"
                >
                  Details
                </Button>
              )}
              <Button
                type="button"
                size="auto"
                variant="ghost"
                aria-label={`More options for ${call.name}’s call`}
                className="size-8 rounded-lg text-[#353241]"
              >
                <Ellipsis aria-hidden="true" className="size-4" />
              </Button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
