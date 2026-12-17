"use client"

import { ArrowLeft, Globe } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { AvailabilitySavedToast } from "@/components/dashboard/availability-saved-toast"
import { AvailabilitySelect } from "@/components/dashboard/availability-select"
import { AvailabilityWeeklyHours } from "@/components/dashboard/availability-weekly-hours"
import { Button } from "@/components/ui/button"

import { useAvailabilitySave } from "@/hooks/use-availability-save"
import { useWeeklyHours } from "@/hooks/use-weekly-hours"

const timezones = [{ label: "Asia/Kolkata (IST)", value: "Asia/Kolkata" }]

export function AvailabilitySettings({
  children,
  bookingPage,
}: {
  children: ReactNode
  bookingPage: ReactNode
}) {
  const schedule = useWeeklyHours()
  const { hasChanges, isSaving, saveAvailability } = useAvailabilitySave(
    schedule.weeklyHours
  )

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
              disabled={!hasChanges || isSaving}
              aria-busy={isSaving}
              onClick={saveAvailability}
              className="min-w-[146px] rounded-[10px] bg-[#18171c] px-[17px] py-2.5 text-sm/4.5 font-semibold text-white hover:bg-[#302e36] disabled:bg-[#ebe9e7] disabled:text-[#a09faa] disabled:opacity-100"
            >
              {(isSaving && "Saving....") || "Save availability"}
            </Button>
          </div>
        </div>
      </header>
      <div className="grid items-start gap-6 @min-[820px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <AvailabilityWeeklyHours {...schedule} />
        <div className="grid gap-4">{children}</div>
      </div>
      <div className="mt-auto">{bookingPage}</div>
      <AvailabilitySavedToast />
    </div>
  )
}
