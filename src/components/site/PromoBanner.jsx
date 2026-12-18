import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { track } from "@/lib/tracking";

export function PromoBanner({ promo, house = "skin", source = "home" }) {
  const [today, setToday] = useState(null);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  if (!promo || promo.active === false || !today) return null;
  if (promo.end_date && promo.end_date < today) return null;

  return (
    <div className="border-b border-border bg-secondary">
      <div className="shell flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-foreground/80">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 flex-none rounded-full bg-rose"
          />
          <span className="text-foreground">{promo.headline}</span>
          <span className="text-rose">{promo.offer}</span>
          {promo.detail ? (
            <span className="hidden text-foreground/55 lg:inline">{promo.detail}</span>
          ) : null}
        </p>
        <Link
          to={promo.cta_url || "/book/facial"}
          onClick={() =>
            track("cta_click", {
              house,
              service: promo.tracking_tag,
              source_page: source,
            })
          }
          className="text-link flex-none self-start sm:self-auto"
        >
          {promo.cta_label || "Book a facial"}
        </Link>
      </div>
    </div>
  );
}