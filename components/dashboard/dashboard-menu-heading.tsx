import type { ReactNode } from "react"

export function DashboardMenuHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-xs/4 font-normal text-[#6a6977] uppercase">
      {children}
    </h2>
  )
}
