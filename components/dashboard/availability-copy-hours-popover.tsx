import { Popover } from "@base-ui/react/popover"
import { Check } from "lucide-react"

import { AvailabilityTimeRange } from "@/components/dashboard/availability-time-range"
import { Button } from "@/components/ui/button"
import { useCopyWeeklyHours } from "@/hooks/use-copy-weekly-hours"
import { haveSameWeeklyHours } from "@/lib/copy-weekly-hours"
import { cn } from "@/lib/utils"
import type { WeeklyTimeSlot } from "@/lib/weekly-hours-config"

const dayListFormat = new Intl.ListFormat("en-GB")

export function AvailabilityCopyHoursPopover({
  day,
  slots,
  weeklyHours,
  onCopy,
}: {
  day: string
  slots: readonly WeeklyTimeSlot[]
  weeklyHours: Record<string, readonly WeeklyTimeSlot[]>
  onCopy: (destinations: readonly string[]) => void
}) {
  const otherDays = Object.entries(weeklyHours).filter(
    ([destination]) => destination !== day
  )
  const matchingDays = otherDays
    .filter(([, hours]) => haveSameWeeklyHours(slots, hours))
    .map(([destination]) => destination)
  const { open, destinations, changeOpen, toggleDestination, submit } =
    useCopyWeeklyHours(onCopy, matchingDays)

  const destinationCount = destinations.length

  return (
    <Popover.Root open={open} onOpenChange={changeOpen}>
      <Popover.Trigger
        aria-label={`Copy ${day} hours`}
        disabled={!slots.length}
        render={
          <Button
            type="button"
            size="auto"
            variant="ghost"
            className="rounded-sm text-xs/4 font-medium text-[#777886] hover:bg-transparent hover:text-[#18171c] disabled:opacity-65 data-popup-open:font-semibold data-popup-open:text-[#18171c] dark:hover:bg-transparent"
          />
        }
      >
        Copy
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          side="bottom"
          align="end"
          sideOffset={8}
          className="z-50"
        >
          <Popover.Popup className="max-h-(--available-height) w-[280px] max-w-[calc(100vw-24px)] overflow-auto rounded-xl border border-[#e3e0db] bg-white p-4 text-[#18171c] shadow-[0_10px_22px_#18171c26] outline-none">
            <Popover.Title className="text-sm/5 font-semibold">
              Copy {day}’s hours to
            </Popover.Title>
            <p className="mt-2 text-xs/4 text-[#5c5d6a]">
              {slots.map((slot, index) => (
                <span key={slot.start}>
                  {index > 0 && ", "}
                  <AvailabilityTimeRange {...slot} />
                </span>
              ))}
            </p>
            {matchingDays.length > 0 && (
              <p className="mt-2.5 rounded-lg bg-[#f1f0ee] px-2.5 py-2 text-xs/4 text-[#353241]">
                {dayListFormat.format(
                  matchingDays.map((matchingDay) => matchingDay.slice(0, 3))
                )}
                {" already "}
                {(matchingDays.length === 1 && "has") || "have"}
                {" these hours — nothing to copy there."}
              </p>
            )}
            <form onSubmit={submit}>
              <fieldset className="mt-1.5">
                <legend className="sr-only">Destination days</legend>
                {otherDays.map(([destination, hours]) => {
                  const alreadyMatches = matchingDays.includes(destination)

                  return (
                    <label
                      key={destination}
                      className={cn(
                        "flex min-h-9 cursor-pointer items-center gap-2.5 py-1 text-[13px]/4.5 font-medium text-[#353241]",
                        alreadyMatches && "cursor-default text-[#898a99]"
                      )}
                    >
                      <span className="relative grid size-[18px] shrink-0 place-items-center">
                        <input
                          type="checkbox"
                          checked={
                            alreadyMatches || destinations.includes(destination)
                          }
                          disabled={alreadyMatches}
                          onChange={(event) =>
                            toggleDestination(
                              destination,
                              event.currentTarget.checked
                            )
                          }
                          className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-[5px] border border-[#d6d2cc] checked:border-[#18171c] checked:bg-[#18171c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default checked:disabled:border-[#d6d2cc] checked:disabled:bg-[#f1f0ee]"
                        />
                        <Check
                          aria-hidden="true"
                          className="pointer-events-none relative size-3.5 text-white opacity-0 peer-checked:opacity-100 peer-disabled:text-[#b1b0ba]"
                          strokeWidth={1.4}
                        />
                      </span>
                      {destination}
                      {alreadyMatches && (
                        <span className="ml-auto text-[11px]/4 font-normal">
                          Same hours
                        </span>
                      )}
                      {!alreadyMatches && !hours.length && (
                        <span className="ml-auto text-[11px]/4 font-normal text-[#747585]">
                          Turns it on
                        </span>
                      )}
                    </label>
                  )
                })}
              </fieldset>
              <Popover.Description className="mt-1.5 text-[11px]/4 text-[#747585]">
                Replaces the hours on the days you pick.
              </Popover.Description>
              <div className="mt-2.5 flex flex-wrap justify-end gap-2">
                <Popover.Close
                  render={
                    <Button
                      type="button"
                      size="auto"
                      variant="outline"
                      className="rounded-[10px] border-[#e3e0db] px-3.5 py-2 text-[13px]/4 font-semibold"
                    />
                  }
                >
                  Cancel
                </Popover.Close>
                <Button
                  type="submit"
                  size="auto"
                  disabled={!destinationCount}
                  className="rounded-[10px] bg-[#18171c] px-3.5 py-2 text-[13px]/4 font-semibold text-white hover:bg-[#302e36]"
                >
                  {destinationCount === 1 && `Copy to ${destinations[0]}`}
                  {destinationCount > 1 && `Copy to ${destinationCount}`}
                  {destinationCount === 0 && "Copy hours"}
                </Button>
              </div>
            </form>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
