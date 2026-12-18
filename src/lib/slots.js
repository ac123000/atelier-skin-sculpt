const DAY_FORMAT = { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" };
const LONG_FORMAT = { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" };

export function formatSlotDate(date, long = false) {
  if (!date) return "";
  return new Date(`${date}T12:00:00Z`).toLocaleDateString(
    "en-US",
    long ? LONG_FORMAT : DAY_FORMAT
  );
}

export function formatSlotTime(time) {
  if (!time) return "";
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "pm" : "am";
  const hour = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour}:${String(minutes || 0).padStart(2, "0")} ${suffix}`;
}

export function slotLabel(session) {
  if (!session) return "";
  return `${formatSlotDate(session.date, true)} at ${formatSlotTime(session.start_time)}`;
}