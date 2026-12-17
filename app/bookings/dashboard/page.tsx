import { ChevronRight, Sparkles } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { BookingsNextCallCard } from "@/components/dashboard/bookings-next-call-card"
import { BookingsRequestCard } from "@/components/dashboard/bookings-request-card"
import { BookingsStatCard } from "@/components/dashboard/bookings-stat-card"
import { BookingsUpcomingCard } from "@/components/dashboard/bookings-upcoming-card"
import { Button, buttonVariants } from "@/components/ui/button"
import { bookingsDashboard } from "@/lib/bookings-dashboard-config"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Bookings | Creators.app",
}

const { stats, requests, upcoming, nextCall, aiBrands } = bookingsDashboard
const brandList = new Intl.ListFormat("en-GB").format(aiBrands)

export default function BookingsDashboardPage() {
  return (
    <div className="@container -mt-2 -ml-1.5 flex flex-col gap-8 pb-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl/8 font-semibold">Bookings</h1>
          <p className="mt-1.5 text-sm/5 text-[#5c5d6a]">
            Manage 1:1 call requests from fans and brands, and your upcoming
            calls.
          </p>
        </div>
        <Link
          href="/bookings/availability"
          className={cn(
            buttonVariants({ variant: "outline", size: "auto" }),
            "gap-2.5 rounded-[10px] border-[#dedde4] px-[19px] py-[11px] text-sm/4.5 font-semibold text-[#18171c]"
          )}
        >
          <Image
            src="/icons/bookings.svg"
            alt=""
            width={12}
            height={13}
            className="brightness-0"
          />
          Manage availability &amp; Pricing
        </Link>
      </header>

      <section
        aria-label="Booking statistics"
        className="grid grid-cols-2 gap-4 border-b border-[#e9e9e9] pb-6 @min-[900px]:grid-cols-4 @min-[900px]:gap-6"
      >
        {stats.map((stat) => (
          <BookingsStatCard key={stat.label} {...stat} />
        ))}
      </section>

      <div className="grid items-start gap-6 @min-[900px]:grid-cols-[minmax(0,2.16fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-6">
          <Button
            type="button"
            size="auto"
            variant="ghost"
            className="gap-1.5 self-end rounded-sm text-[13px]/4.5 text-[#353241] hover:bg-transparent"
          >
            Past calls{" "}
            <ChevronRight
              aria-hidden="true"
              className="size-3"
              strokeWidth={1.5}
            />
          </Button>
          <section
            aria-labelledby="booking-requests-heading"
            className="grid gap-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id="booking-requests-heading"
                className="inline-flex items-center gap-2 text-[11px]/4 font-semibold tracking-wide text-[#5c5d6a] uppercase"
              >
                Needs your response
                <span className="rounded-full bg-[#f3f4f7] px-2 text-xs/4.5 text-[#18171c]">
                  {requests.length}
                </span>
              </h2>
              <p className="text-xs/4 text-[#747585]">
                Unanswered requests expire after 48h, or 2h before the call
              </p>
            </div>
            {requests.map((request) => (
              <BookingsRequestCard key={request.id} request={request} />
            ))}
          </section>
          <section
            aria-labelledby="upcoming-bookings-heading"
            className="grid gap-3"
          >
            <h2
              id="upcoming-bookings-heading"
              className="inline-flex items-center gap-2 text-[11px]/4 font-semibold tracking-wide text-[#5c5d6a] uppercase"
            >
              Upcoming
              <span className="rounded-full bg-[#f3f4f7] px-2 text-xs/4.5 text-[#18171c]">
                {upcoming.length}
              </span>
            </h2>
            <BookingsUpcomingCard calls={upcoming} />
          </section>
        </div>
        <aside className="grid gap-4">
          <BookingsNextCallCard call={nextCall} />
          <div className="flex items-center gap-3 rounded-xl border border-[#dedde4] bg-white px-4 py-3 text-[13px]/4.5 font-medium">
            <Sparkles
              aria-hidden="true"
              className="size-4 shrink-0"
              strokeWidth={1.5}
            />
            <p className="flex-1">
              Your AI agent spoke with {aiBrands.length} brands — {brandList}
            </p>
            <Button
              type="button"
              size="auto"
              variant="ghost"
              className="gap-1.5 rounded-sm text-[13px]/4.5 font-semibold hover:bg-transparent"
            >
              View all{" "}
              <ChevronRight
                aria-hidden="true"
                className="size-3"
                strokeWidth={1.5}
              />
            </Button>
          </div>
        </aside>
      </div>
    </div>
  )
}
