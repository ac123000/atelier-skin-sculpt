import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/tracking";
import { ClassCalendar } from "./ClassCalendar";

export function BookingFlow({ house, services, addons = [], source, intro, footer, sessions }) {
  const navigate = useNavigate();
  const [selectedName, setSelectedName] = useState(services[0]?.name || "");
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [selectedSessionId, setSelectedSessionId] = useState(null);

  const selected = services.find((item) => item.name === selectedName) || services[0];
  const needsTime = Boolean(sessions);
  const selectedSession =
    (sessions || []).find((session) => session.id === selectedSessionId) || null;
  const chosenAddons = addons.filter((addon) => selectedAddons.includes(addon.name));
  const total =
    (selected?.price || 0) + chosenAddons.reduce((sum, addon) => sum + (addon.price || 0), 0);

  const toggleAddon = (name) =>
    setSelectedAddons((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name]
    );

  return (
    <div className="min-w-0">
      {intro ? (
        <p className="mb-6 max-w-xl text-sm leading-relaxed text-foreground/65">
          {intro}
        </p>
      ) : null}

      <fieldset>
        <legend className="field-label">Choose one</legend>
        <div className="grid gap-3">
          {services.map((service) => {
            const checked = selectedName === service.name;
            const meta = [
              service.duration_minutes ? `${service.duration_minutes} min` : null,
              service.price_unit,
            ]
              .filter(Boolean)
              .join(" · ");

            return (
              <label
                key={service.name}
                className={`flex cursor-pointer items-start gap-4 border p-4 transition-colors ${
                  checked
                    ? "border-rose/60 bg-secondary"
                    : "border-border hover:border-foreground/30"
                }`}
              >
                <input
                  type="radio"
                  name="booking-service"
                  className="mt-1.5 h-4 w-4 flex-none"
                  checked={checked}
                  onChange={() => {
                    setSelectedName(service.name);
                    setSelectedSessionId(null);
                  }}
                />
                <span className="flex-1">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-lg uppercase tracking-[0.08em]">
                      {service.name}
                    </span>
                    <span className="font-display text-lg">${service.price}</span>
                  </span>
                  {meta ? (
                    <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-[0.2em] text-foreground/50">
                      {meta}
                    </span>
                  ) : null}
                  <span className="mt-2 block text-sm leading-relaxed text-foreground/65">
                    {service.description}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {needsTime ? (
        <fieldset className="mt-6 min-w-0">
          <legend className="field-label">Pick a time</legend>
          <ClassCalendar
            sessions={(sessions || []).filter(
              (session) => session.class_name === selectedName
            )}
            selectedId={selectedSessionId}
            onSelect={setSelectedSessionId}
          />
        </fieldset>
      ) : null}

      {addons.length ? (
        <fieldset className="mt-6 min-w-0">
          <legend className="field-label">Add-ons</legend>
          <p className="mb-3 text-sm leading-relaxed text-foreground/60">
            Optional, added to the same appointment and paid together.
          </p>
          <div className="grid gap-3">
            {addons.map((addon) => {
              const checked = selectedAddons.includes(addon.name);
              return (
                <label
                  key={addon.name}
                  className={`flex cursor-pointer items-start gap-4 border p-4 transition-colors ${
                    checked
                      ? "border-rose/60 bg-secondary"
                      : "border-border hover:border-foreground/30"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="mt-1.5 h-4 w-4 flex-none"
                    checked={checked}
                    onChange={() => toggleAddon(addon.name)}
                  />
                  <span className="flex-1">
                    <span className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-base uppercase tracking-[0.08em]">
                        {addon.name}
                      </span>
                      <span className="font-display text-base">+${addon.price}</span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-foreground/60">
                      {[addon.duration_minutes ? `${addon.duration_minutes} min` : null, addon.description]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {footer}

      {addons.length ? (
        <div className="mt-6 flex items-baseline justify-between border-t border-border pt-4">
          <span className="eyebrow">Total today</span>
          <span className="font-display text-xl">${total}</span>
        </div>
      ) : null}

      <button
        type="button"
        disabled={needsTime && !selectedSession}
        className={`btn btn-solid w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-40 ${
          addons.length ? "mt-4" : "mt-6"
        }`}
        onClick={() => {
          track("booking_start", {
            house,
            service: selectedName,
            source_page: source,
          });
          navigate({
            to: "/checkout",
            search: {
              service: selectedName,
              house,
              session: selectedSession?.id,
              addons: chosenAddons.length
                ? chosenAddons.map((addon) => addon.name).join(",")
                : undefined,
            },
          });
        }}
      >
        Continue
        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
      </button>
      {needsTime && !selectedSession ? (
        <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-foreground/45">
          Pick a time above to continue
        </p>
      ) : null}
    </div>
  );
}