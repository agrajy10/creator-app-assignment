import { format, parseISO } from "date-fns"
import { ChevronRight, Clock, Phone, Video } from "lucide-react"
import Image from "next/image"

import { AvailabilityTimeRange } from "@/components/dashboard/availability-time-range"
import { Button } from "@/components/ui/button"
import { SettingsCard } from "@/components/ui/settings-card"
import {
  bookingPriceFormat,
  type BookingRequest,
} from "@/lib/bookings-dashboard-config"

export function BookingsRequestCard({ request }: { request: BookingRequest }) {
  const ModeIcon = { Video, Voice: Phone }[request.mode]

  return (
    <SettingsCard
      aria-labelledby={`request-${request.id}`}
      className="space-y-3.5 text-[13px]/4.5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <span
            aria-hidden="true"
            className="grid size-6 shrink-0 place-items-center rounded-full bg-[#f3f4f7] font-semibold text-[#353241]"
          >
            {request.name[0]}
          </span>
          <div className="grid gap-1.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <h3
                id={`request-${request.id}`}
                className="text-base/5 font-semibold text-[#18171c]"
              >
                {request.name}
              </h3>
              <span className="inline-flex items-center gap-1.5 text-[11px]/4 font-medium text-[#353241]">
                <ModeIcon
                  aria-hidden="true"
                  className="size-3"
                  strokeWidth={1.5}
                />
                {request.mode} · {request.duration} min
              </span>
            </div>
            <p>
              {request.handle} · {request.bookingHistory}
            </p>
          </div>
        </div>
        <div className="ml-auto grid justify-items-end gap-1.5">
          <p className="text-base/5 font-semibold text-[#18171c]">
            {bookingPriceFormat.format(request.price)}
          </p>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf1e2] px-2.5 py-1 text-[11px]/3.5 font-medium text-[#a85b00]">
            <Clock aria-hidden="true" className="size-2.5" strokeWidth={1.5} />
            Respond in {request.responseHours}h
          </p>
        </div>
      </div>
      <p className="flex items-center gap-2 font-medium text-[#353241]">
        <Image src="/icons/bookings.svg" alt="" width={12} height={13} />
        <span>
          {format(parseISO(request.date), "EEE, MMM d")} ·{" "}
          <AvailabilityTimeRange start={request.start} end={request.end} />
        </span>
      </p>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <Button
          type="button"
          size="auto"
          variant="ghost"
          className="gap-1.5 rounded-sm text-[13px]/4.5 text-[#353241] hover:bg-transparent"
        >
          View details{" "}
          <ChevronRight
            aria-hidden="true"
            className="size-3"
            strokeWidth={1.5}
          />
        </Button>
        <div className="ml-auto flex gap-2.5">
          <Button
            type="button"
            size="auto"
            variant="outline"
            className="rounded-[10px] border-[#dedde4] px-3.5 py-2 text-[13px]/4.5 font-semibold text-[#18171c]"
          >
            Decline
          </Button>
          <Button
            type="button"
            size="auto"
            className="rounded-[10px] bg-[#18171c] px-3.5 py-2 text-[13px]/4.5 font-semibold text-white hover:bg-[#302e36]"
          >
            Accept
          </Button>
        </div>
      </div>
    </SettingsCard>
  )
}
