export type BookingCall = {
  id: string
  name: string
  mode: "Video" | "Voice"
  duration: number
  date: string
  start: string
  end: string
  price: number
  startsInMinutes?: number
}

export type BookingRequest = BookingCall & {
  handle: string
  bookingHistory: string
  responseHours: number
}

export const bookingPriceFormat = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

const nextCall: BookingCall = {
  id: "kabir",
  name: "Kabir Singh",
  mode: "Video",
  duration: 30,
  date: "2026-10-05",
  start: "16:00",
  end: "16:30",
  price: 1500,
  startsInMinutes: 8,
}

export const bookingsDashboard = {
  stats: [
    { label: "Total live streams", total: 1000, weeklyIncrease: 12 },
    { label: "Total video calls", total: 1000, weeklyIncrease: 12 },
    { label: "Total audio calls", total: 1000, weeklyIncrease: 12 },
    { label: "Total bookings", total: 1000, weeklyIncrease: 12 },
  ],
  requests: [
    {
      id: "priya",
      name: "Priya Sharma",
      mode: "Video",
      duration: 30,
      date: "2026-10-08",
      start: "16:00",
      end: "16:30",
      price: 1500,
      handle: "@priya.wellness",
      bookingHistory: "First-time booking",
      responseHours: 22,
    },
    {
      id: "rohan",
      name: "Rohan Mehta",
      mode: "Voice",
      duration: 15,
      date: "2026-10-09",
      start: "11:00",
      end: "11:15",
      price: 800,
      handle: "@rohan.lifts",
      bookingHistory: "Booked 2 calls before",
      responseHours: 40,
    },
  ] satisfies BookingRequest[],
  upcoming: [
    nextCall,
    {
      id: "ananya",
      name: "Ananya Rao",
      mode: "Voice",
      duration: 15,
      date: "2026-10-07",
      start: "18:00",
      end: "18:15",
      price: 800,
    },
    {
      id: "meera",
      name: "Meera Iyer",
      mode: "Video",
      duration: 30,
      date: "2026-10-10",
      start: "12:00",
      end: "12:30",
      price: 1500,
    },
  ] satisfies BookingCall[],
  nextCall,
  aiBrands: ["Zomato", "Lenskart"],
}
