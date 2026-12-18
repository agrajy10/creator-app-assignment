"use client"

import { Dialog } from "@base-ui/react/dialog"
import { format, parseISO } from "date-fns"
import { ChevronRight, Clock, Phone, Video, X } from "lucide-react"
import Image from "next/image"
import { useRef } from "react"

import { AvailabilityTimeRange } from "@/components/dashboard/availability-time-range"
import { BookingsDeclineRequestDialog } from "@/components/dashboard/bookings-decline-request-dialog"
import { Button } from "@/components/ui/button"
import { useBookingRequestPanels } from "@/hooks/use-booking-request-panels"
import {
  bookingPriceFormat,
  type BookingRequest,
} from "@/lib/bookings-dashboard-config"

export function BookingsRequestDetailsDrawer({
  request,
}: {
  request: BookingRequest
}) {
  const panels = useBookingRequestPanels()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const ModeIcon = { Video, Voice: Phone }[request.mode]
  const firstName = request.name.split(" ")[0]
  const overlapCount = request.overlappingRequests ?? 0
  const overlapLabel = (overlapCount === 1 && "request") || "requests"
  const details = [
    {
      label: "Call",
      icon: (
        <ModeIcon aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
      ),
      value: (
        <>
          {request.mode} call · {request.duration} min
        </>
      ),
      hint: null,
    },
    {
      label: "When",
      icon: <Image src="/icons/bookings.svg" alt="" width={12} height={13} />,
      value: (
        <>
          {format(parseISO(request.date), "EEE, MMM d")} ·{" "}
          <AvailabilityTimeRange start={request.start} end={request.end} /> IST
        </>
      ),
      hint:
        overlapCount > 0 &&
        `${overlapCount} other ${overlapLabel} for this time — the first one you accept gets the slot`,
    },
    {
      label: "Payment",
      icon: <Image src="/icons/wallet.svg" alt="" width={13} height={13} />,
      value: <>{bookingPriceFormat.format(request.price)} paid</>,
      hint: `Held safely until you accept. Refunded to ${firstName} automatically if you decline.`,
    },
  ]

  return (
    <>
      <Dialog.Root
        open={panels.detailsOpen}
        onOpenChange={panels.changeDetailsOpen}
        onOpenChangeComplete={panels.finishDetailsTransition}
      >
        <Dialog.Trigger
          ref={triggerRef}
          aria-label={`View details for ${request.name}`}
          render={
            <Button
              type="button"
              size="auto"
              variant="ghost"
              className="gap-1.5 rounded-sm text-[13px]/4.5 text-[#353241] hover:bg-transparent"
            />
          }
        >
          View details{" "}
          <ChevronRight
            aria-hidden="true"
            className="size-3"
            strokeWidth={1.5}
          />
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#18171c]/24 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
          <Dialog.Popup
            finalFocus={() => panels.restoreDetailsFocus && triggerRef.current}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[500px] flex-col rounded-l-2xl bg-white px-5 py-5 text-[#18171c] shadow-[-12px_0_24px_#18171c26] transition-transform duration-200 outline-none data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none sm:px-7 sm:py-7"
          >
            <header className="flex shrink-0 gap-3.5 border-b border-[#dedde4] pb-5">
              <span
                aria-hidden="true"
                className="grid size-[52px] shrink-0 place-items-center rounded-full bg-[#f3f4f7] text-xl font-semibold text-[#353241]"
              >
                {request.name[0]}
              </span>
              <div className="min-w-0 flex-1">
                <Dialog.Title className="text-xl/6 font-semibold">
                  {request.name}
                </Dialog.Title>
                <Dialog.Description className="mt-1 text-[13px]/4.5 text-[#5c5d6a]">
                  {request.handle}
                  {request.fanSince &&
                    ` · Fan since ${format(parseISO(request.fanSince), "MMM yyyy")}`}
                </Dialog.Description>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#f3f4f7] px-2.5 py-1 text-[11px]/3.5 font-medium text-[#353241]">
                    {request.bookingHistory}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf1e2] px-2.5 py-1 text-[11px]/3.5 font-medium text-[#a85b00]">
                    <Clock
                      aria-hidden="true"
                      className="size-2.5"
                      strokeWidth={1.5}
                    />
                    Respond in {request.responseHours}h
                  </span>
                </div>
              </div>
              <Dialog.Close
                aria-label="Close request details"
                render={
                  <Button
                    type="button"
                    size="auto"
                    variant="ghost"
                    className="size-6 self-start rounded-md text-[#5c5d6a]"
                  />
                }
              >
                <X
                  aria-hidden="true"
                  className="size-[18px]"
                  strokeWidth={1.5}
                />
              </Dialog.Close>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto py-5">
              <dl className="grid gap-3.5">
                {details.map(({ label, icon, value, hint }) => (
                  <div key={label} className="relative min-h-8 pl-11">
                    <dt className="text-xs/4 text-[#5c5d6a]">
                      <span className="absolute top-0 left-0 grid size-8 place-items-center rounded-lg bg-[#f3f4f7] text-[#353241]">
                        {icon}
                      </span>
                      {label}
                    </dt>
                    <dd className="text-sm/5 font-semibold">{value}</dd>
                    {hint && (
                      <dd className="mt-0.5 text-xs/[17px] text-[#747585]">
                        {hint}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
              <div className="mt-5 rounded-xl bg-[#f3f4f7] p-4">
                <h3 className="text-xs/4 font-semibold text-[#5c5d6a]">
                  Message from {firstName}
                </h3>
                <blockquote className="mt-1.5 text-sm/[21px] text-[#353241]">
                  “{request.message}”
                </blockquote>
              </div>
            </div>
            <footer className="flex shrink-0 justify-end gap-2.5 border-t border-[#dedde4] pt-4">
              <Button
                type="button"
                size="auto"
                variant="outline"
                onClick={panels.requestDecline}
                className="rounded-[10px] border-[#d93e43] px-[18px] py-[11px] text-sm/4.5 font-semibold text-[#d13b40] hover:bg-[#fdf1f1] hover:text-[#b82f34]"
              >
                Decline
              </Button>
              <Button
                type="button"
                size="auto"
                className="rounded-[10px] bg-[#18171c] px-[18px] py-[11px] text-sm/4.5 font-semibold text-white hover:bg-[#302e36]"
              >
                Accept
              </Button>
            </footer>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
      <BookingsDeclineRequestDialog
        request={request}
        open={panels.declineOpen}
        onOpenChange={panels.closeDecline}
        returnFocus={() => triggerRef.current}
        message={panels.message}
        onMessageChange={panels.setMessage}
      />
    </>
  )
}
