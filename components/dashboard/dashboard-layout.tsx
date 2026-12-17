import type { ReactNode } from "react"

import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"

export function DashboardLayout({
  children,
  currentItem,
}: {
  children: ReactNode
  currentItem: string
}) {
  return (
    <div className="grid min-h-dvh grid-cols-[266px_minmax(0,1fr)] bg-white text-[#18171c]">
      <DashboardSidebar currentItem={currentItem} />
      <main className="min-w-0 px-10 py-10">{children}</main>
    </div>
  )
}
