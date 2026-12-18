import { slotLabel } from "@/lib/slots";

export function OrderSummary({ service, house, addons = [], slot }) {
  const houseName = house === "sculpt" ? "Atelier Sculpt" : "Atelier Skin";
  const meta = [
    service.duration_minutes ? `${service.duration_minutes} min` : null,
    service.price_unit,
  ]
    .filter(Boolean)
    .join(" · ");
  const total =
    (service.price || 0) + addons.reduce((sum, addon) => sum + (addon.price || 0), 0);

  return (
    <div className="border border-border bg-card p-6">
      <p className="eyebrow">{houseName}</p>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <p className="font-display text-2xl uppercase tracking-[0.06em]">
          {service.name}
        </p>
        <p className="font-display text-2xl">${service.price}</p>
      </div>
      {meta ? (
        <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-foreground/50">
          {meta}
        </p>
      ) : null}
      {slot ? (
        <p className="mt-3 border-l border-gold/50 pl-3 text-sm leading-relaxed text-foreground/80">
          {slotLabel(slot)}
        </p>
      ) : null}
      {service.description ? (
        <p className="mt-3 text-sm leading-relaxed text-foreground/65">
          {service.description}
        </p>
      ) : null}

      {addons.length ? (
        <>
          <p className="eyebrow mt-5">Add-ons</p>
          <ul className="mt-2 divide-y divide-border">
            {addons.map((addon) => (
              <li
                key={addon.name}
                className="flex items-baseline justify-between gap-4 py-2 text-sm"
              >
                <span className="text-foreground/80">{addon.name}</span>
                <span className="font-display text-base">${addon.price}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <div className="rule my-5" />
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-foreground/65">Due today</span>
        <span className="font-display text-xl">${total}</span>
      </div>
    </div>
  );
}