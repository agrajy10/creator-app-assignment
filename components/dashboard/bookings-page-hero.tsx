import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function BookingsPageHero() {
  return (
    <section
      aria-labelledby="bookings-hero-heading"
      className="@container relative isolate overflow-hidden rounded-3xl bg-[#18171c] text-white"
    >
      <div className="relative z-10 px-6 pt-10 pb-2 @min-[640px]:px-14 @min-[1000px]:py-[54px]">
        <div className="max-w-[550px]">
          <p className="text-xs/4 font-semibold tracking-[0.16em] text-[#aaa8b5] uppercase">
            Bookings · 1:1 calls
          </p>
          <h2
            id="bookings-hero-heading"
            className="mt-5 text-3xl/9 font-semibold @min-[640px]:text-[38px]/[46px]"
          >
            Get paid for your time,
            <br className="hidden @min-[640px]:inline" /> and let brands come to
            you
          </h2>
          <p className="mt-5 max-w-[530px] text-base/[25px] text-[#c8c6d0]">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>
          <Link
            href="/bookings/availability"
            className={cn(
              buttonVariants({ size: "auto" }),
              "mt-[19px] gap-2.5 rounded-xl bg-white px-[21px] py-[13px] text-base/5 font-semibold text-[#18171c] hover:bg-[#f3f4f7]"
            )}
          >
            Set up bookings
            <ArrowUpRight aria-hidden="true" className="size-[15px]" />
          </Link>
          <p className="mt-[17px] text-[13px]/5 text-[#9b99a8]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>
      </div>
      <Image
        src="/bookings-visual.svg"
        alt="Example booking request from Priya Sharma and a brand collaboration notification"
        width={416}
        height={404}
        unoptimized
        className="ml-auto block h-auto max-w-full @min-[1000px]:absolute @min-[1000px]:top-1/2 @min-[1000px]:right-0 @min-[1000px]:-translate-y-1/2"
      />
    </section>
  )
}
