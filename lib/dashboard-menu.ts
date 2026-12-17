import type { StaticImageData } from "next/image"

import analyticsIcon from "@/icons/analytics.svg"
import bookingsIcon from "@/icons/bookings.svg"
import brandsIcon from "@/icons/brands.svg"
import dmIcon from "@/icons/dm.svg"
import homeIcon from "@/icons/home.svg"
import learnIcon from "@/icons/learn.svg"
import messagesIcon from "@/icons/messages.svg"
import postsIcon from "@/icons/posts.svg"
import walletIcon from "@/icons/wallet.svg"

export type DashboardMenuItemConfig = {
  id: string
  label: string
  href: string
  icon: StaticImageData
  badge?: number
}

const currentPage = "/bookings"

export const dashboardMenu: ReadonlyArray<{
  heading: string
  items: readonly DashboardMenuItemConfig[]
}> = [
  {
    heading: "Overview",
    items: [
      { id: "home", label: "Home", href: currentPage, icon: homeIcon },
      {
        id: "bookings",
        label: "Bookings",
        href: currentPage,
        icon: bookingsIcon,
      },
      {
        id: "messages",
        label: "Messages",
        href: currentPage,
        icon: messagesIcon,
      },
      {
        id: "analytics",
        label: "Analytics",
        href: currentPage,
        icon: analyticsIcon,
      },
    ],
  },
  {
    heading: "Main",
    items: [
      {
        id: "brands",
        label: "Brands & Work",
        href: currentPage,
        icon: brandsIcon,
        badge: 3,
      },
      { id: "dm", label: "DM Automation", href: currentPage, icon: dmIcon },
      {
        id: "posts",
        label: "Scheduling Posts",
        href: currentPage,
        icon: postsIcon,
      },
    ],
  },
  {
    heading: "More",
    items: [
      {
        id: "wallet",
        label: "Wallet & Earnings",
        href: currentPage,
        icon: walletIcon,
      },
      {
        id: "learn",
        label: "Learn & Earn",
        href: currentPage,
        icon: learnIcon,
      },
    ],
  },
]
