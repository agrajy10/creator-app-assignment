"use client"

import { AvailabilitySelect } from "@/components/dashboard/availability-select"
import { Button } from "@/components/ui/button"
import { SettingsCard } from "@/components/ui/settings-card"
import { SettingsCardHeading } from "@/components/ui/settings-card-heading"
import {
  bookingRules,
  useAvailabilityBookingRules,
} from "@/hooks/use-availability-booking-rules"

export function AvailabilityBookingRules() {
  const { values, changeRule, resetRules } = useAvailabilityBookingRules()

  return (
    <SettingsCard aria-labelledby="booking-rules-heading">
      <SettingsCardHeading id="booking-rules-heading">
        Booking rules
      </SettingsCardHeading>
      <p>Recommended settings — most creators keep these.</p>
      <div className="flex flex-col gap-3.5">
        {bookingRules.map(({ label, items }) => (
          <div
            key={label}
            className="flex flex-wrap items-center justify-between gap-2 text-[13px]/4.5 font-medium text-[#353241]"
          >
            <span>{label}</span>
            <AvailabilitySelect
              label={label}
              items={items}
              value={values[label]}
              onValueChange={(value) => changeRule(label, value)}
            />
          </div>
        ))}
        <Button
          type="button"
          onClick={resetRules}
          size="auto"
          variant="ghost"
          className="self-start rounded-sm text-xs/4 font-semibold text-[#353241]"
        >
          Reset to recommended
        </Button>
      </div>
    </SettingsCard>
  )
}
