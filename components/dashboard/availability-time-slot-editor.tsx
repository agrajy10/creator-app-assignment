import { Check, X } from "lucide-react"

import { AvailabilityTimeSelect } from "@/components/dashboard/availability-time-select"
import { Button } from "@/components/ui/button"
import { useWeeklyTimeSlotDraft } from "@/hooks/use-weekly-time-slot-draft"
import type { WeeklyTimeSlot } from "@/lib/weekly-hours-config"

export function AvailabilityTimeSlotEditor({
  day,
  slots,
  initialSlot,
  onSave,
  onCancel,
}: {
  day: string
  slots: readonly WeeklyTimeSlot[]
  initialSlot?: WeeklyTimeSlot
  onSave: (slot: WeeklyTimeSlot) => void
  onCancel: () => void
}) {
  const {
    start,
    end,
    startOptions,
    endOptions,
    canSubmit,
    changeStart,
    setEnd,
    submit,
  } = useWeeklyTimeSlotDraft(slots, onSave, initialSlot)

  return (
    <form
      aria-label={`${(initialSlot && "Edit") || "Add"} ${day} hours`}
      onSubmit={submit}
      className="flex w-fit flex-wrap items-center gap-1.5 rounded-[10px] bg-[#f1f0ee] px-1.5 py-1"
    >
      <AvailabilityTimeSelect
        label="Start time"
        placeholder="Start time"
        options={startOptions}
        value={start}
        onValueChange={changeStart}
      />
      <span aria-hidden="true" className="text-[#5c5d6a]">
        –
      </span>
      <AvailabilityTimeSelect
        label="End time"
        placeholder="End time"
        options={endOptions}
        value={end}
        onValueChange={setEnd}
      />
      <Button
        type="submit"
        size="auto"
        aria-label={`Confirm ${day} time slot`}
        disabled={!canSubmit}
        className="size-7 rounded-lg bg-[#18171c] text-white hover:bg-[#302e36]"
      >
        <Check aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
      </Button>
      <Button
        type="button"
        size="auto"
        variant="outline"
        aria-label={`Cancel ${day} time slot change`}
        onClick={onCancel}
        className="size-7 rounded-lg border-[#e3e0db] bg-transparent text-[#5c5d6a]"
      >
        <X aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
      </Button>
    </form>
  )
}
