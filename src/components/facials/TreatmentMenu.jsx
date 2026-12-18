const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function TreatmentMenu({ services }) {
  const facials = services.filter((service) => service.category === "facial");
  const addons = services.filter((service) => service.category === "facial_addon");

  return (
    <div>
      <div className="space-y-5">
        {facials.map((service) => (
          <article
            key={service.name}
            id={slug(service.name)}
            className="grid gap-7 border border-border bg-card p-7 md:grid-cols-[1.25fr_0.75fr] md:gap-10 md:p-9"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="display text-[clamp(1.5rem,3vw,2rem)]">{service.name}</h3>
                <p className="font-display text-2xl">${service.price}</p>
              </div>
              <p className="eyebrow mt-2">
                {[service.duration_minutes ? `${service.duration_minutes} min` : null, service.price_unit]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <p className="mt-4 text-sm leading-[1.75] text-foreground/70">
                {service.description}
              </p>
              {service.who_for ? (
                <p className="mt-4 text-sm leading-relaxed text-foreground/60">
                  <span className="text-foreground/85">Who it is for: </span>
                  {service.who_for}
                </p>
              ) : null}
            </div>

            <div className="space-y-5 border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              {service.includes && service.includes.length ? (
                <div>
                  <p className="eyebrow">What to expect</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-foreground/65">
                    {service.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {service.aftercare ? (
                <div>
                  <p className="eyebrow">Aftercare</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                    {service.aftercare}
                  </p>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {addons.length ? (
        <div className="mt-5 border border-border bg-card p-7">
          <h3 className="display text-xl">Add to any facial</h3>
          <ul className="mt-4 divide-y divide-border">
            {addons.map((addon) => (
              <li key={addon.name} className="flex items-baseline justify-between gap-4 py-3">
                <span>
                  <span className="block text-sm text-foreground/85">{addon.name}</span>
                  <span className="block text-xs text-foreground/55">
                    {addon.duration_minutes} min · {addon.description}
                  </span>
                </span>
                <span className="font-display text-lg">${addon.price}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}