// Sample weekly mat class timetable for the preview site (replace with the real times).
// Sessions are generated for the next 14 days, counted from today in the visitor's browser.
export const WEEKLY_TIMETABLE = {
  weekday: [
    ["06:30", "Power Pilates Hot"],
    ["09:30", "TFR Mat"],
    ["12:00", "Power Pilates Hot"],
    ["17:30", "TFR Mat"],
    ["19:00", "Power Pilates Hot"],
  ],
  weekend: [
    ["08:30", "Power Pilates Hot"],
    ["10:00", "TFR Mat"],
    ["11:30", "Power Pilates Hot"],
  ],
};

const DURATION = { "Power Pilates Hot": 50, "TFR Mat": 45 };

export function generateSessions(days = 14, from = new Date()) {
  const sessions = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    for (const [start_time, class_name] of WEEKLY_TIMETABLE[isWeekend ? "weekend" : "weekday"]) {
      // Skip classes that already started today.
      if (i === 0) {
        const [h, m] = start_time.split(":").map(Number);
        if (h * 60 + m <= from.getHours() * 60 + from.getMinutes()) continue;
      }
      const seed = (d.getDate() * 7 + start_time.length + start_time.charCodeAt(1)) % 9;
      sessions.push({
        id: `${date}-${start_time}-${class_name}`.replace(/\W+/g, "-"),
        class_name,
        date,
        start_time,
        duration_minutes: DURATION[class_name] || 50,
        spots: 2 + seed,
        active: true,
      });
    }
  }
  return sessions;
}
