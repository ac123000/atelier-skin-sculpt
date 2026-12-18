import { Link } from "@tanstack/react-router";

export function ServiceCard({ service, id, bookTo, bookLabel = "Book", onBook }) {
  const meta = [service.duration_minutes ? `${service.duration_minutes} min` : null, service.price_unit]
    .filter(Boolean)
    .join(" · ");

  return (
    <article id={id} className="flex flex-col border border-border bg-card p-6 md:p-7">
      <div className="flex items-start justify-between gap-4">
        <h3 className="display text-2xl">{service.name}</h3>
        <p className="whitespace-nowrap font-display text-2xl text-foreground">
          ${service.price}
        </p>
      </div>
      {meta ? <p className="eyebrow mt-2">{meta}</p> : null}
      <p className="mt-4 text-sm leading-relaxed text-foreground/70">
        {service.description}
      </p>
      {service.includes && service.includes.length ? (
        <ul className="mt-4 space-y-1.5 text-sm text-foreground/60">
          {service.includes.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className="text-foreground/30">
                ·
              </span>
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {bookTo ? (
        <div className="mt-auto pt-6">
          <Link
            to={bookTo}
            onClick={onBook}
            className="btn btn-outline btn-sm w-full"
          >
            {bookLabel}
          </Link>
        </div>
      ) : null}
    </article>
  );
}

export function TestimonialCard({ item }) {
  return (
    <figure className="flex h-full flex-col border border-border bg-card p-7">
      <span
        className={`eyebrow ${item.house === "skin" ? "text-rose" : "text-gold"}`}
      >
        {item.house === "skin" ? "Atelier Skin" : "Atelier Sculpt"}
      </span>
      <blockquote className="mt-4 font-display text-[1.3rem] leading-[1.45] text-foreground/90">
        “{item.quote}”
      </blockquote>
      <figcaption className="mt-auto pt-6 text-sm text-foreground/55">
        {item.author}
        {item.detail ? ` · ${item.detail}` : ""}
      </figcaption>
    </figure>
  );
}