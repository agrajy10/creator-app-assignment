import { Menu } from "@base-ui/react/menu"
import { ChevronsUpDown } from "lucide-react"

export function DashboardAccountMenu() {
  return (
    <Menu.Root>
      <Menu.Trigger className="flex w-full items-center gap-3 rounded-xl border border-[#dedde4] bg-white px-2.5 py-[11px] text-left">
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-full bg-[#292929] text-xs text-white"
        >
          KD
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="text-sm/4.5 font-medium">Karina Dang</span>
          <span className="truncate text-[11px]/4 text-[#6a6977]">
            karinadang.design@gmail.com
          </span>
        </span>
        <ChevronsUpDown
          aria-hidden="true"
          className="size-4 shrink-0 text-[#5f5f69]"
          strokeWidth={1.5}
        />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner
          side="top"
          sideOffset={6}
          className="z-50 w-(--anchor-width)"
        >
          <Menu.Popup className="rounded-xl border border-[#dedde4] bg-white p-1 text-sm text-[#353241] shadow-md outline-none">
            <Menu.LinkItem
              href="#"
              closeOnClick
              className="block rounded-lg px-3 py-2 outline-none data-highlighted:bg-[#f3f4f7]"
            >
              Logout
            </Menu.LinkItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
