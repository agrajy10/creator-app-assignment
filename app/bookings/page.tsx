import type { Metadata } from "next"

import { BookingsGetStarted } from "@/components/dashboard/bookings-get-started"
import { BookingsPageHero } from "@/components/dashboard/bookings-page-hero"

export const metadata: Metadata = {
  title: "Bookings | Creators.app",
}

export default function BookingsPage() {
  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[28px]/9 font-semibold">Bookings</h1>
        <p className="mt-1 text-sm/5 text-[#5c5d6a]">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </header>
      <BookingsPageHero />
      <BookingsGetStarted />
    </div>
  )
}
