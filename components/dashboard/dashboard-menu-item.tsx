import Image from "next/image"
import Link from "next/link"

import type { DashboardMenuItemConfig } from "@/lib/dashboard-menu"

export function DashboardMenuItem({
  item,
  current,
}: {
  item: DashboardMenuItemConfig
  current?: "page"
}) {
  return (
    <li>
      <Link
        href={item.href}
        aria-current={current}
        className="flex items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-[11px] text-base/5 hover:bg-white/60 aria-[current=page]:border-[#dedde4] aria-[current=page]:bg-white"
      >
        <Image
          src={item.icon}
          alt=""
          width={15}
          height={15}
          className="size-[15px] shrink-0 object-contain"
        />
        <span>{item.label}</span>
        {item.badge !== undefined && (
          <span className="ml-auto flex min-w-[18px] items-center justify-center rounded-full bg-[#e7434a] px-1 text-xs/4.5 text-white">
            {item.badge}
          </span>
        )}
      </Link>
    </li>
  )
}
