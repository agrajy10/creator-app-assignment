import { Radio, TrendingUp } from "lucide-react"

const numberFormat = new Intl.NumberFormat("en-IN")

export function BookingsStatCard({
  label,
  total,
  weeklyIncrease,
}: {
  label: string
  total: number
  weeklyIncrease: number
}) {
  return (
    <div className="grid gap-5 rounded-lg border border-[#e9e9e9] p-2.5 pb-4">
      <div className="grid grid-cols-[auto_1fr] items-start gap-1.5 rounded bg-[#f2f2f2] p-1.5 pb-3">
        <span className="grid size-[19px] place-items-center rounded bg-[#e2dce9] text-[#633894]">
          <Radio aria-hidden="true" className="size-3.5" />
        </span>
        <div>
          <h2 className="text-[15px]/5 font-normal text-[#727272]">{label}</h2>
          <p className="text-lg/6 font-semibold text-black">
            {numberFormat.format(total)}
          </p>
        </div>
      </div>
      <p className="flex flex-wrap items-center gap-x-1.5 px-0.5 text-base/5 text-[#747474]">
        <TrendingUp
          aria-hidden="true"
          className="size-4 text-[#2b9136]"
          strokeWidth={1.5}
        />
        <span className="font-medium text-[#2b9136]">
          +{numberFormat.format(weeklyIncrease)}
        </span>
        from last week
      </p>
    </div>
  )
}
