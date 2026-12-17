import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SettingsCard } from "@/components/ui/settings-card"
import { SettingsCardHeading } from "@/components/ui/settings-card-heading"

export function AvailabilityUnavailableDays() {
  return (
    <SettingsCard aria-labelledby="unavailable-days-heading">
      <SettingsCardHeading id="unavailable-days-heading">
        Unavailable days
      </SettingsCardHeading>
      <p>
        No one can book you on these days. If your AI agent is on, it still
        takes brand calls.
      </p>
      <div className="flex items-center gap-3.5 rounded-[10px] bg-[#f3f4f7] px-3 py-2.5">
        <div className="grid shrink-0 text-center">
          <span className="text-[10px]/3.5 font-medium text-[#898a99] uppercase">
            Oct
          </span>
          <span className="text-base/5 font-semibold text-[#18171c]">
            15–18
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px]/4.5 font-semibold text-[#18171c]">
            Travelling
          </p>
          <p>Unavailable all day</p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="auto"
          aria-label="Remove Travelling dates"
          className="rounded-sm text-[#898a99]"
        >
          <X aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        </Button>
      </div>
      <Button
        type="button"
        variant="outline"
        size="auto"
        className="w-full rounded-[10px] border-[#dedde4] px-2 py-2 text-[13px]/4 font-semibold text-[#18171c]"
      >
        Add unavailable days
      </Button>
    </SettingsCard>
  )
}
