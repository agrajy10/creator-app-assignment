import { SettingsCard } from "@/components/ui/settings-card"
import { SettingsCardHeading } from "@/components/ui/settings-card-heading"

export function AvailabilityBarter() {
  return (
    <SettingsCard aria-labelledby="barter-collaborations-heading">
      <SettingsCardHeading id="barter-collaborations-heading">
        Barter collaborations
      </SettingsCardHeading>
      <p>
        Whether brands can offer you a product-exchange deal instead of a paid
        one — based on your Instagram follower count.
      </p>
      <p className="flex items-start gap-2 text-[13px]/4.5 font-semibold text-[#18171c]">
        <span
          aria-hidden="true"
          className="mt-1.5 size-2 shrink-0 rounded-full bg-current"
        />
        Available to you — under 10,000 Instagram followers
      </p>
      <p>
        AI never takes a barter call, even if your AI agent is on. You’ll handle
        those yourself.
      </p>
    </SettingsCard>
  )
}
