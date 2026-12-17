export type WeeklyTimeSlot = {
  start: string
  end: string
}

export type WeeklyHours = Record<string, readonly WeeklyTimeSlot[]>

export const defaultWeeklyHours: WeeklyHours = {
  Monday: [
    { start: "10:00", end: "13:00" },
    { start: "15:00", end: "18:00" },
  ],
  Tuesday: [
    { start: "10:00", end: "13:00" },
    { start: "14:00", end: "18:00" },
  ],
  Wednesday: [{ start: "10:00", end: "18:00" }],
  Thursday: [
    { start: "11:00", end: "13:00" },
    { start: "14:00", end: "18:00" },
  ],
  Friday: [{ start: "10:00", end: "16:00" }],
  Saturday: [{ start: "11:00", end: "14:00" }],
  Sunday: [],
}
