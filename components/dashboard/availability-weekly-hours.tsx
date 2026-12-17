import { Shield } from "lucide-react"

import { AvailabilityCopyHoursPopover } from "@/components/dashboard/availability-copy-hours-popover"
import { AvailabilityTimeSlotEditor } from "@/components/dashboard/availability-time-slot-editor"
import { AvailabilityWeeklyHoursRow } from "@/components/dashboard/availability-weekly-hours-row"
import { SettingsCard } from "@/components/ui/settings-card"
import { SettingsCardHeading } from "@/components/ui/settings-card-heading"
import type { useWeeklyHours } from "@/hooks/use-weekly-hours"

export function AvailabilityWeeklyHours({
  weeklyHours,
  edit,
  startEdit,
  cancelEdit,
  saveSlot,
  copyHours,
}: ReturnType<typeof useWeeklyHours>) {
  return (
    <SettingsCard
      aria-labelledby="weekly-hours-heading"
      className="@container space-y-1.5 p-6 text-[13px]/[18px]"
    >
      <SettingsCardHeading id="weekly-hours-heading">
        Weekly hours
      </SettingsCardHeading>
      <p>
        Set when you’re free. Fans and brands book from these hours — you
        approve every request. Brand calls follow your AI agent’s hours while
        it’s on.
      </p>
      <ul
        className="mt-[18px] divide-y divide-[#dedde4]"
        aria-label="Weekly schedule"
      >
        {Object.entries(weeklyHours).map(([day, slots]) => (
          <AvailabilityWeeklyHoursRow
            key={day}
            day={day}
            slots={slots}
            onStartEdit={(slot) => startEdit(day, slot)}
            editingSlot={(edit?.day === day && edit.slot) || undefined}
            copyControl={
              <AvailabilityCopyHoursPopover
                day={day}
                slots={slots}
                weeklyHours={weeklyHours}
                onCopy={(destinations) => copyHours(day, destinations)}
              />
            }
          >
            {edit?.day === day && (
              <AvailabilityTimeSlotEditor
                key={edit.slot?.start ?? "new"}
                day={day}
                slots={slots}
                initialSlot={edit.slot}
                onSave={saveSlot}
                onCancel={cancelEdit}
              />
            )}
          </AvailabilityWeeklyHoursRow>
        ))}
      </ul>
      <div className="mt-[17px] flex items-start gap-2.5 rounded-[10px] bg-[#f3f4f7] px-3.5 py-3 text-xs/4.5 text-[#353241]">
        <Shield
          aria-hidden="true"
          className="mt-0.5 size-3.5 shrink-0"
          strokeWidth={1.5}
        />
        <p>
          Changes to your hours only apply to new bookings — calls already
          booked won’t change. Every request needs your approval, and unanswered
          requests expire after 48h or 2h before the call.
        </p>
      </div>
    </SettingsCard>
  )
}
