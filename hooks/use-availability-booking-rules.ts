import { useState } from "react"

export const bookingRules = [
  {
    label: "Break between calls",
    recommended: "15 min",
    options: ["5 min", "10 min", "15 min", "30 min"],
  },
  {
    label: "Notice before a booking",
    recommended: "24 hours",
    options: ["2 hours", "12 hours", "24 hours", "48 hours"],
  },
  {
    label: "Book up to",
    recommended: "30 days ahead",
    options: [
      "7 days ahead",
      "14 days ahead",
      "30 days ahead",
      "60 days ahead",
    ],
  },
].map(({ options, ...rule }) => ({
  ...rule,
  items: options.map((option) => ({ label: option, value: option })),
}))

const recommendedValues = Object.fromEntries(
  bookingRules.map(({ label, recommended }) => [label, recommended])
)

export function useAvailabilityBookingRules() {
  const [values, setValues] = useState(recommendedValues)

  function changeRule(label: string, value: string | null) {
    if (value !== null) {
      setValues((previous) => ({ ...previous, [label]: value }))
    }
  }

  function resetRules() {
    setValues(recommendedValues)
  }

  return { values, changeRule, resetRules }
}
