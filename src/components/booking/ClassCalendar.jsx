import { useState } from "react";
import { formatSlotDate, formatSlotTime } from "@/lib/slots";

export function ClassCalendar({ sessions = [], selectedId, onSelect }) {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = sessions
    .filter((session) => session.date && session.date >= today)
    .sort((a, b) =>
      `${a.date} ${a.start_time || ""}`.localeCompare(`${b.date} ${b.start_time || ""}`)
    );

  const dates = [...new Set(upcoming.map((session) => session.date))];
  const [pickedDate, setPickedDate] = useState(null);
  const activeDate = dates.includes(pickedDate) ? pickedDate : dates[0];

  if (!upcoming.length) {
    return (
      <p className="border border-border bg-card p-5 text-sm leading-relaxed text-foreground/60">
        New times are being posted. Text the studio and the front desk will send this
        week's classes.
      </p>
    );
  }

  const slots = upcoming.filter((session) => session.date === activeDate);

  return (
    <div className="min-w-0">
      <p className="mb-3 border border-gold/40 bg-secondary px-3 py-2 text-xs leading-relaxed text-foreground/70">
        Hypothetical schedule for this preview only. Class times and spots are examples, not the real
        timetable.
      </p>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {dates.map((date) => {
          const isActive = date === activeDate;
          return (
            <button
              key={date}
              type="button"
              onClick={() => setPickedDate(date)}
              aria-pressed={isActive}
              className={`min-w-[6rem] flex-none border px-3 py-3 text-center transition-colors ${
                isActive
                  ? "border-gold/70 bg-secondary text-foreground"
                  : "border-border text-foreground/70 hover:border-foreground/30"
              }`}
            >
              <span className="block font-mono text-[0.55rem] uppercase tracking-[0.18em]">
                {formatSlotDate(date)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {slots.map((slot) => {
          const isSelected = slot.id === selectedId;
          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => onSelect(isSelected ? null : slot.id)}
              aria-pressed={isSelected}
              className={`flex items-center justify-between border px-4 py-3 text-left transition-colors ${
                isSelected
                  ? "border-gold/70 bg-secondary"
                  : "border-border hover:border-foreground/30"
              }`}
            >
              <span className="font-display text-lg">
                {formatSlotTime(slot.start_time)}
              </span>
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-foreground/50">
                {slot.spots ? `${slot.spots} spots` : "class"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}