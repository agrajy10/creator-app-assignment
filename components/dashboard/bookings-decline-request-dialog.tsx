import { Dialog } from "@base-ui/react/dialog"
import { format, parseISO } from "date-fns"
import { Check, X } from "lucide-react"
import Image from "next/image"
import { useId, useRef } from "react"

import { Button } from "@/components/ui/button"
import { ModalContainer } from "@/components/ui/modal-container"
import {
  bookingPriceFormat,
  type BookingRequest,
} from "@/lib/bookings-dashboard-config"

const declineReasons = [
  "I’m not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
]

const maxMessageLength = 300

export function BookingsDeclineRequestDialog({
  request,
  open,
  onOpenChange,
  returnFocus,
  message,
  onMessageChange,
}: {
  request: BookingRequest
  open: boolean
  onOpenChange: (open: boolean) => void
  returnFocus: () => HTMLButtonElement | null
  message: string
  onMessageChange: (message: string) => void
}) {
  const firstName = request.name.split(" ")[0]
  const start = parseISO(`${request.date}T${request.start}`)
  const price = bookingPriceFormat.format(request.price)
  const formId = useId()
  const messageRef = useRef<HTMLTextAreaElement>(null)

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#18171c]/45" />
        <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
          <Dialog.Popup
            render={<ModalContainer />}
            initialFocus={messageRef}
            finalFocus={returnFocus}
            className="relative grid w-full max-w-[560px] gap-[18px] rounded-[18px] border-0 p-5 text-[#353241] shadow-[0_10px_24px_#18171c30] outline-none sm:p-7"
          >
            <header className="pr-8">
              <Dialog.Title className="text-xl/6 font-semibold text-[#18171c]">
                Decline {firstName}’s request?
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-[13px]/4.5 text-[#5c5d6a]">
                {format(start, "EEE, MMM d · h:mm a")} · {request.mode} ·{" "}
                {request.duration} min · {price}
              </Dialog.Description>
            </header>
            <Dialog.Close
              aria-label="Close decline dialog"
              render={
                <Button
                  type="button"
                  size="auto"
                  variant="ghost"
                  className="absolute top-5 right-5 size-6 rounded-md text-[#5c5d6a] sm:top-7 sm:right-6"
                />
              }
            >
              <X aria-hidden="true" className="size-[18px]" strokeWidth={1.5} />
            </Dialog.Close>

            <fieldset>
              <legend className="text-[13px]/4.5 font-semibold">Reason</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {declineReasons.map((reason, index) => (
                  <label key={reason} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name={`${formId}-reason`}
                      value={reason}
                      defaultChecked={index === 0}
                      className="peer sr-only"
                    />
                    <span className="block rounded-full border border-[#dedde4] px-3 py-1.5 text-[13px]/4.5 font-medium peer-checked:border-[#18171c] peer-checked:bg-[#18171c] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                      {reason}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor={`${formId}-message`}
                className="text-[13px]/4.5 font-semibold"
              >
                Message for {firstName}{" "}
                <span className="font-normal text-[#747585]">(optional)</span>
              </label>
              <p
                id={`${formId}-message-hint`}
                className="mt-1.5 text-xs/4 text-[#5c5d6a]"
              >
                {firstName} will see this. A short note on why helps.
              </p>
              <div className="mt-1.5 rounded-[10px] border border-[#dedde4] focus-within:border-[#18171c] focus-within:ring-1 focus-within:ring-[#18171c]">
                <textarea
                  ref={messageRef}
                  id={`${formId}-message`}
                  aria-describedby={`${formId}-message-hint ${formId}-message-count`}
                  maxLength={maxMessageLength}
                  value={message}
                  onChange={(event) =>
                    onMessageChange(event.currentTarget.value)
                  }
                  placeholder={`e.g. “So sorry ${firstName}, I’m travelling that day — would love to chat another time!”`}
                  rows={2}
                  className="block w-full resize-y rounded-[10px] border-0 bg-transparent px-4 pt-3 text-sm/5 text-[#18171c] outline-none placeholder:text-[#9695a3]"
                />
                <p
                  id={`${formId}-message-count`}
                  className="px-4 pt-2 pb-2.5 text-right text-xs/4 text-[#747585]"
                >
                  {message.length} / {maxMessageLength}
                </p>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5">
              <span className="relative mt-0.5 grid size-[18px] shrink-0 place-items-center">
                <input
                  type="checkbox"
                  defaultChecked
                  aria-describedby={`${formId}-booking-link-hint`}
                  className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-[5px] border border-[#d6d2cc] checked:border-[#18171c] checked:bg-[#18171c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                />
                <Check
                  aria-hidden="true"
                  className="pointer-events-none relative size-3.5 text-white opacity-0 peer-checked:opacity-100"
                  strokeWidth={1.5}
                />
              </span>
              <span className="text-sm/5 font-medium text-[#18171c]">
                Send my booking link so {firstName} can pick another time
                <span
                  id={`${formId}-booking-link-hint`}
                  className="mt-0.5 block text-xs/4 font-normal text-[#5c5d6a]"
                >
                  They’ll see your open times for the next 30 days.
                </span>
              </span>
            </label>

            <div className="flex items-center gap-2.5 rounded-[10px] bg-[#f3f4f7] px-3.5 py-2.5 text-xs/4.5">
              <Image
                src="/icons/wallet.svg"
                alt=""
                width={13}
                height={13}
                className="shrink-0"
              />
              <p>
                {firstName} gets {price} back automatically. The slot opens up
                for others.
              </p>
            </div>

            <footer className="flex flex-wrap justify-end gap-2.5">
              <Dialog.Close
                render={
                  <Button
                    type="button"
                    size="auto"
                    variant="outline"
                    className="rounded-[10px] border-[#dedde4] px-[18px] py-[11px] text-sm/4.5 font-semibold text-[#18171c]"
                  />
                }
              >
                Cancel
              </Dialog.Close>
              <Dialog.Close
                render={
                  <Button
                    type="button"
                    size="auto"
                    className="rounded-[10px] bg-[#d64144] px-[18px] py-[11px] text-sm/4.5 font-semibold text-white hover:bg-[#bc3438]"
                  />
                }
              >
                Decline request
              </Dialog.Close>
            </footer>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
