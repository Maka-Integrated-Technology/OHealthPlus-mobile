// MOCK: no health-tracker / HealthKit / Health Connect integration exists yet.
// Values come from the Figma frames ("health tracker", section 5169:*).
export type Metric = "steps" | "sleep" | "calories" | "heart" | "distance";

export const METRICS: { id: Metric; label: string; color: string; unit: string; max: number; ticks: number[] }[] = [
  { id: "steps", label: "Steps", color: "#22C55E", unit: "value: ", max: 12000, ticks: [0, 3000, 6000, 9000, 12000] },
  { id: "sleep", label: "Sleep", color: "#528BFF", unit: " hrs", max: 16, ticks: [0, 4, 8, 12, 16] },
  { id: "calories", label: "Calories", color: "#F38744", unit: "kcal", max: 1200, ticks: [0, 300, 600, 900, 1200] },
  { id: "heart", label: "Heart Rate", color: "#F97066", unit: "bpm", max: 140, ticks: [0, 35, 70, 105, 140] },
  { id: "distance", label: "Distance", color: "#14B8A6", unit: "km", max: 100, ticks: [0, 25, 50, 75, 100] },
];

export const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"];
export const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];

export const TREND_DATA: Record<"week" | "month", Record<Metric, number[]>> = {
  week: {
    steps: [3200, 4800, 6200, 7400, 5200, 8800, 7100, 9000],
    sleep: [6, 7, 9, 8, 7, 10, 9, 8],
    calories: [420, 500, 500, 640, 520, 760, 610, 700],
    heart: [64, 68, 70, 72, 69, 74, 71, 70],
    distance: [12, 18, 35, 28, 22, 45, 38, 41],
  },
  month: {
    steps: [4200, 5600, 6200, 7000, 6400, 8200, 7800, 9100],
    sleep: [6, 7, 9, 8, 8, 9, 8, 10],
    calories: [380, 450, 500, 620, 560, 700, 640, 720],
    heart: [66, 68, 70, 71, 69, 72, 70, 70],
    distance: [20, 32, 35, 44, 40, 55, 52, 60],
  },
};

export const SLEEP_BARS = [103, 72, 92, 55, 85, 64, 82];
export const SLEEP_DAYS = ["M", "T", "W", "T", "F", "S", "S"];

export const INSIGHTS = [
  { emoji: "👣", text: "You're averaging 8,100 steps daily this week — great consistency!", bg: "#F0FDF4" },
  { emoji: "🌙", text: "Your sleep increased by 42 minutes compared to last week.", bg: "#EFF6FF" },
  { emoji: "❤️", text: "Your resting heart rate remains stable at 68–72 BPM.", bg: "#FAF5FF" },
];
