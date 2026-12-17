import { ChevronRight } from "lucide-react"

import { DashboardAccountMenu } from "@/components/dashboard/dashboard-account-menu"
import { DashboardMenu } from "@/components/dashboard/dashboard-menu"
import { DashboardMenuHeading } from "@/components/dashboard/dashboard-menu-heading"

export function DashboardSidebar({ currentItem }: { currentItem: string }) {
  return (
    <aside className="flex flex-col gap-6 border-r border-[#bbb9ba] bg-[#f3f4f7] px-5 py-6 text-[#353241]">
      <div className="flex items-center gap-2 text-base/6 font-semibold">
        <span aria-hidden="true" className="size-6 rounded-md bg-[#18171c]" />
        Creators.app
      </div>
      <div className="grid gap-3.5">
        <DashboardMenuHeading>Your website</DashboardMenuHeading>
        <button
          type="button"
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[#dedde4] bg-white p-[11px] text-left text-sm/5"
        >
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-[#292929] text-xs text-white"
          >
            AK
          </span>
          <span className="flex-1">creators.app/aanya</span>
          <ChevronRight
            aria-hidden="true"
            className="size-4 text-[#5f5f69]"
            strokeWidth={1.5}
          />
        </button>
      </div>
      <DashboardMenu currentItem={currentItem} />
      <div className="mt-auto">
        <DashboardAccountMenu />
      </div>
    </aside>
  )
}
