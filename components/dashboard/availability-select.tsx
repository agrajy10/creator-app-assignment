import type { ReactNode } from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type AvailabilitySelectProps = {
  label: string
  items: { label: string; value: string }[]
  defaultValue?: string
  value?: string
  onValueChange?: (value: string | null) => void
  icon?: ReactNode
  variant?: "default" | "outline"
}

export function AvailabilitySelect({
  label,
  items,
  icon,
  variant,
  ...props
}: AvailabilitySelectProps) {
  return (
    <Select items={items} {...props}>
      <SelectTrigger aria-label={label} variant={variant}>
        {icon}
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} align="end">
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
