import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function AvailabilityTimeSelect({
  label,
  placeholder,
  options,
  value,
  onValueChange,
}: {
  label: string
  placeholder: string
  options: { label: string; value: string; disabled: boolean; inUse: boolean }[]
  value: string | null
  onValueChange: (value: string | null) => void
}) {
  return (
    <Select items={options} value={value} onValueChange={onValueChange}>
      <SelectTrigger
        aria-label={label}
        variant="outline"
        className="min-w-[92px] gap-2 rounded-lg border-[#e3e0db] px-2.5 text-[#18171c] data-[size=default]:h-[33px]"
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent
        align="start"
        alignItemWithTrigger={false}
        className="flex max-h-[min(248px,var(--available-height))] min-w-[190px] flex-col overflow-hidden border-[#e3e0db]"
        listClassName="min-h-0 overflow-y-auto"
        footer={
          <p className="mx-1.5 shrink-0 border-t border-[#e3e0db] px-0.5 pt-1 pb-2.5 text-[11px]/3.5 text-[#747585]">
            Times already in your hours are greyed out.
          </p>
        }
      >
        <SelectGroup className="p-1.5">
          {options.map(({ label, value, disabled, inUse }) => (
            <SelectItem
              key={value}
              value={value}
              disabled={disabled}
              className="min-h-8 px-2.5 pr-8 data-selected:bg-[#f1f0ee] data-selected:font-semibold data-disabled:pr-2.5"
            >
              {label}
              {inUse && (
                <span className="ml-auto self-center text-[10px]/3.5">
                  In use
                </span>
              )}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
