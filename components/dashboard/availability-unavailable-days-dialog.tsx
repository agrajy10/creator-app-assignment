"use client"

import { Dialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"

import { AvailabilityCalendar } from "@/components/dashboard/availability-calendar"
import { Button } from "@/components/ui/button"
import { ModalContainer } from "@/components/ui/modal-container"

export function AvailabilityUnavailableDaysDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={
          <Button
            type="button"
            variant="outline"
            size="auto"
            className="w-full rounded-[10px] border-[#dedde4] px-2 py-2 text-[13px]/4 font-semibold text-[#18171c]"
          />
        }
      >
        Add unavailable days
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#18171c]/45" />
        <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
          <Dialog.Popup
            render={<ModalContainer />}
            className="relative w-full max-w-[560px] rounded-[18px] border-0 p-5 text-[#18171c] shadow-[0_10px_24px_#18171c30] outline-none sm:p-7"
          >
            <Dialog.Title className="pr-8 text-xl/6 font-semibold">
              Add unavailable days
            </Dialog.Title>
            <Dialog.Description className="mt-1.5 text-[13px]/4.5 text-[#5c5d6a]">
              Pick the days you’re not available. No one can book you on these
              days.
            </Dialog.Description>
            <Dialog.Close
              aria-label="Close"
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="auto"
                  className="absolute top-5 right-5 rounded-md p-1 text-[#5c5d6a] sm:top-7 sm:right-6"
                />
              }
            >
              <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
            </Dialog.Close>
            <div className="mt-[18px]">
              <AvailabilityCalendar />
            </div>
            <footer className="mt-[18px] flex flex-wrap justify-end gap-2.5">
              <Dialog.Close
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="auto"
                    className="rounded-[10px] border-[#e3e0db] px-[17px] py-3 text-sm/4 font-semibold text-[#18171c]"
                  />
                }
              >
                Cancel
              </Dialog.Close>
              <Button
                type="button"
                size="auto"
                disabled
                className="rounded-[10px] bg-[#18171c] px-[17px] py-3 text-sm/4 font-semibold text-white disabled:opacity-75"
              >
                Add unavailable days
              </Button>
            </footer>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
