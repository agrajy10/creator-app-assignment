import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import bookingsIcon from "@/icons/bookings.svg"
import { cn } from "@/lib/utils"

export function BookingsGetStarted() {
  return (
    <section
      aria-labelledby="bookings-get-started-heading"
      className="@container overflow-hidden rounded-[20px] border border-[#dedde4]"
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#dedde4] px-7 py-[17px]">
        <h2
          id="bookings-get-started-heading"
          className="text-xs/4 font-semibold tracking-[0.12em] text-[#5c5d6a] uppercase"
        >
          Get started · 2 steps + 2 s optional
        </h2>
        <div className="flex items-center gap-2.5 text-xs/4.5 font-medium text-[#5c5d6a]">
          <span aria-hidden="true" className="flex gap-1">
            <span className="h-1 w-7 rounded-full bg-[#dedde4]" />
            <span className="h-1 w-7 rounded-full bg-[#dedde4]" />
          </span>
          <span>0 of 2 done</span>
        </div>
      </header>
      <ol className="grid divide-y divide-[#dedde4] @min-[720px]:grid-cols-2 @min-[720px]:divide-x @min-[720px]:divide-y-0">
        <li className="px-7 pt-6 pb-7">
          <span
            aria-hidden="true"
            className="grid size-[30px] place-items-center rounded-lg bg-[#f3f4f7] text-[13px] font-semibold text-[#353241]"
          >
            1
          </span>
          <h3 className="mt-2.5 text-[17px]/6 font-semibold">
            Set your hours &amp; prices
          </h3>
          <p className="mt-2.5 text-sm/5 text-[#5c5d6a]">
            Pick when people can book you and what each call costs — all on one
            page.
          </p>
          <Link
            href="/bookings"
            className={cn(
              buttonVariants({ size: "auto" }),
              "mt-6 gap-2 rounded-[10px] bg-[#18171c] px-3.5 py-[7px] text-[13px]/4.5 font-semibold text-white hover:bg-[#302e36]"
            )}
          >
            <Image
              src={bookingsIcon}
              alt=""
              width={13}
              height={13}
              className="size-[13px] object-contain brightness-0 invert"
            />
            Set hours &amp; prices
          </Link>
        </li>
        <li className="px-7 pt-6 pb-7">
          <span
            aria-hidden="true"
            className="grid size-[30px] place-items-center rounded-lg bg-[#f3f4f7] text-[13px] font-semibold text-[#353241]"
          >
            2
          </span>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <h3 className="text-[17px]/6 font-semibold">
              Let AI take brand calls
            </h3>
            <span className="rounded-full bg-[#f3f4f7] px-2.5 py-0.5 text-[11px]/4.5 font-medium text-[#353241]">
              Optional
            </span>
          </div>
          <p className="mt-2.5 text-sm/5 text-[#5c5d6a]">
            Your AI agent talks in your voice, finds out budget and timeline,
            and sends you a summary.
          </p>
        </li>
      </ol>
    </section>
  )
}
