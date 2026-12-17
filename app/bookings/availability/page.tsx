import { ArrowLeft, Globe } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { AvailabilityBarter } from "@/components/dashboard/availability-barter"
import { AvailabilityBookingPage } from "@/components/dashboard/availability-booking-page"
import { AvailabilityBookingRules } from "@/components/dashboard/availability-booking-rules"
import { AvailabilitySelect } from "@/components/dashboard/availability-select"
import { AvailabilityUnavailableDays } from "@/components/dashboard/availability-unavailable-days"
import { AvailabilityWeeklyHours } from "@/components/dashboard/availability-weekly-hours"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Availability | Creators.app",
}

const timezones = [{ label: "Asia/Kolkata (IST)", value: "Asia/Kolkata" }]

export default function AvailabilityPage() {
  return (
    <div className="@container -mt-3 -mb-4 flex min-h-[calc(100dvh-52px)] flex-col gap-6">
      <header className="space-y-6">
        <Link
          href="/bookings"
          className="inline-flex items-center gap-2 text-[13px]/4.5 font-medium text-[#5c5d6a] hover:text-[#18171c]"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-3.5"
            strokeWidth={1.5}
          />
          Bookings
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl/8 font-semibold">Availability</h1>
            <p className="mt-1.5 text-sm/5 text-[#5c5d6a]">
              Set when people can book you, and what your calls cost.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <AvailabilitySelect
              label="Timezone"
              items={timezones}
              defaultValue="Asia/Kolkata"
              icon={
                <Globe
                  aria-hidden="true"
                  className="size-3 stroke-[1.6] text-[#5c5d6a]"
                />
              }
              variant="outline"
            />
            <Button
              type="button"
              size="auto"
              disabled
              className="rounded-[10px] bg-[#ebe9e7] px-[17px] py-2.5 text-sm/4.5 font-semibold text-[#a09faa] disabled:opacity-100"
            >
              Save availability
            </Button>
          </div>
        </div>
      </header>
      <div className="grid items-start gap-6 @min-[820px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <AvailabilityWeeklyHours />
        <div className="grid gap-4">
          <AvailabilityUnavailableDays />
          <AvailabilityBookingRules />
          <AvailabilityBarter />
        </div>
      </div>
      <div className="mt-auto">
        <AvailabilityBookingPage />
      </div>
    </div>
  )
}
