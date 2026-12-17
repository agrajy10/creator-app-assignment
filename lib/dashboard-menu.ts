export type DashboardMenuItemConfig = {
  id: string
  label: string
  href: string
  icon: string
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
      { id: "home", label: "Home", href: currentPage, icon: "/icons/home.svg" },
      {
        id: "bookings",
        label: "Bookings",
        href: currentPage,
        icon: "/icons/bookings.svg",
      },
      {
        id: "messages",
        label: "Messages",
        href: currentPage,
        icon: "/icons/messages.svg",
      },
      {
        id: "analytics",
        label: "Analytics",
        href: currentPage,
        icon: "/icons/analytics.svg",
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
        icon: "/icons/brands.svg",
        badge: 3,
      },
      {
        id: "dm",
        label: "DM Automation",
        href: currentPage,
        icon: "/icons/dm.svg",
      },
      {
        id: "posts",
        label: "Scheduling Posts",
        href: currentPage,
        icon: "/icons/posts.svg",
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
        icon: "/icons/wallet.svg",
      },
      {
        id: "learn",
        label: "Learn & Earn",
        href: currentPage,
        icon: "/icons/learn.svg",
      },
    ],
  },
]
