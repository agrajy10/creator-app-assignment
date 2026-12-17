import type { ReactNode } from "react"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"

export default function BookingsLayout({ children }: { children: ReactNode }) {
  return <DashboardLayout currentItem="bookings">{children}</DashboardLayout>
}
