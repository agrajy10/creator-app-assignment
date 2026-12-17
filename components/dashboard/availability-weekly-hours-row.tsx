import { format, parseISO } from "date-fns"
import { Check, Plus } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { WeeklyTimeSlot } from "@/lib/weekly-hours-config"

export function AvailabilityWeeklyHoursRow({
  day,
  slots,
  onStartEdit,
  children,
}: {
  day: string
  slots: readonly WeeklyTimeSlot[]
  onStartEdit: () => void
  children?: ReactNode
}) {
  const isAvailable = slots.length > 0

  return (
    <li className="grid min-h-[46px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-3 @min-[500px]:grid-cols-[140px_minmax(0,1fr)_auto]">
      <div
        className={cn(
          "flex items-center gap-4 text-sm/5 font-semibold",
          isAvailable && "text-[#18171c]",
          !isAvailable && "font-medium text-[#898a99]"
        )}
      >
        <span className="relative grid size-5 shrink-0 place-items-center">
          <input
            aria-label={`${day} availability`}
            type="checkbox"
            checked={isAvailable}
            disabled
            className="absolute inset-0 size-full appearance-none rounded-[5px] border-[1.5px] border-[#d6d2cc] checked:border-[#18171c] checked:bg-[#18171c]"
          />
          {isAvailable && (
            <Check
              aria-hidden="true"
              className="pointer-events-none relative size-3.5 text-white"
              strokeWidth={1.4}
            />
          )}
        </span>
        {day}
      </div>
      <div className="col-span-2 col-start-1 row-start-2 flex min-w-0 flex-col gap-2 @min-[500px]:col-span-1 @min-[500px]:col-start-2 @min-[500px]:row-start-1">
        <div className="flex flex-wrap items-center gap-2">
          {slots.map(({ start, end }) => {
            const startTime = parseISO(`2000-01-01T${start}`)
            const endTime = parseISO(`2000-01-01T${end}`)
            const startPeriod = format(startTime, "a")
            const endPeriod = format(endTime, "a")

            return (
              <span
                key={start}
                className="rounded-lg border border-[#d6d2cc] bg-white px-3 py-[7px] text-[13px]/4.5 font-medium whitespace-nowrap text-[#18171c]"
              >
                {format(startTime, "h:mm")}
                {startPeriod !== endPeriod && ` ${startPeriod}`}
                {" – "}
                {format(endTime, "h:mm a")}
              </span>
            )
          })}
          {isAvailable && !children && (
            <Button
              type="button"
              size="auto"
              variant="outline"
              aria-label={`Add time slot for ${day}`}
              onClick={onStartEdit}
              className="size-[30px] rounded-[9px] border-[#dedde4] text-[#353241]"
            >
              <Plus aria-hidden="true" className="size-3.5" />
            </Button>
          )}
          {!isAvailable && (
            <span className="text-[13px]/4.5 text-[#898a99]">Unavailable</span>
          )}
        </div>
        {children}
      </div>
      <Button
        type="button"
        size="auto"
        variant="ghost"
        aria-label={`Copy ${day} hours`}
        disabled
        className="col-start-2 row-start-1 justify-self-end rounded-sm text-xs/4 font-medium text-[#898a99] disabled:opacity-100 @min-[500px]:col-start-3"
      >
        Copy
      </Button>
    </li>
  )
}
