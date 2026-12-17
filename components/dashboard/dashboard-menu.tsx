import { DashboardMenuHeading } from "@/components/dashboard/dashboard-menu-heading"
import { DashboardMenuItem } from "@/components/dashboard/dashboard-menu-item"
import { dashboardMenu } from "@/lib/dashboard-menu"

export function DashboardMenu({ currentItem }: { currentItem: string }) {
  return (
    <nav aria-label="Creator dashboard" className="flex flex-col gap-6">
      {dashboardMenu.map(({ heading, items }) => (
        <div key={heading}>
          <div className="mb-2 px-2.5">
            <DashboardMenuHeading>{heading}</DashboardMenuHeading>
          </div>
          <ul>
            {items.map((item) => (
              <DashboardMenuItem
                key={item.id}
                item={item}
                current={(item.id === currentItem && "page") || undefined}
              />
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
