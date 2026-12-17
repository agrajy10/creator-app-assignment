import type { Metadata } from "next"

import { AvailabilityBarter } from "@/components/dashboard/availability-barter"
import { AvailabilityBookingPage } from "@/components/dashboard/availability-booking-page"
import { AvailabilityBookingRules } from "@/components/dashboard/availability-booking-rules"
import { AvailabilitySettings } from "@/components/dashboard/availability-settings"
import { AvailabilityUnavailableDays } from "@/components/dashboard/availability-unavailable-days"
import { ToastProvider } from "@/components/ui/toast"

export const metadata: Metadata = {
  title: "Availability | Creators.app",
}

export default function AvailabilityPage() {
  return (
    <ToastProvider limit={1}>
      <AvailabilitySettings bookingPage={<AvailabilityBookingPage />}>
        <AvailabilityUnavailableDays />
        <AvailabilityBookingRules />
        <AvailabilityBarter />
      </AvailabilitySettings>
    </ToastProvider>
  )
}
