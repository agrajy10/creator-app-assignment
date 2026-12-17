import { ArrowUpRight, Globe } from "lucide-react"

import { Button } from "@/components/ui/button"

export function AvailabilityBookingPage() {
  return (
    <aside
      aria-label="Your booking page"
      className="ml-auto flex w-fit flex-wrap items-center gap-2.5 rounded-[28px] border border-[#dedde4] bg-white py-2 pr-2 pl-4 shadow-[0_8px_20px_#18171c26]"
    >
      <Globe
        aria-hidden="true"
        className="mr-0.5 size-3.5 text-[#353241]"
        strokeWidth={1.6}
      />
      <div>
        <p className="text-[11px]/4 font-medium text-[#5c5d6a]">
          Your booking page
        </p>
        <p className="text-[13px]/4.5 font-semibold">creator.link/aisha</p>
      </div>
      <Button
        type="button"
        variant="outline"
        size="auto"
        className="rounded-full border-[#dedde4] px-3.5 py-2 text-[13px]/4 font-semibold"
      >
        Copy
      </Button>
      <Button
        type="button"
        size="auto"
        className="gap-2 rounded-full bg-[#18171c] px-3.5 py-2 text-[13px]/4 font-semibold text-white hover:bg-[#302e36]"
      >
        <ArrowUpRight aria-hidden="true" className="size-3.5" />
        Open
      </Button>
    </aside>
  )
}
