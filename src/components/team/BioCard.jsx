export function BioCard({ member }) {
  const accent = member.house === "skin" ? "text-rose" : "text-gold";

  return (
    <article className="flex h-full flex-col border border-border bg-card p-7">
      <p className={`eyebrow ${accent}`}>
        {member.house === "skin" ? "Atelier Skin" : "Atelier Sculpt"}
      </p>
      <h3 className="display mt-2 text-2xl">{member.name}</h3>
      {member.role ? (
        <p className="mt-1 text-sm text-foreground/60">{member.role}</p>
      ) : null}
      {member.credentials && member.credentials.length ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {member.credentials.map((credential) => (
            <li
              key={credential}
              className="border border-border px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-foreground/60"
            >
              {credential}
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-4 text-sm leading-[1.75] text-foreground/70">{member.bio}</p>
      {member.instagram ? (
        <a
          href={member.instagram}
          target="_blank"
          rel="noreferrer"
          className="text-link mt-auto pt-6"
        >
          Follow me
        </a>
      ) : null}
    </article>
  );
}

export function TestimonialGrid({ items, house }) {
  const filtered = house ? items.filter((item) => item.house === house) : items;
  if (!filtered.length) return null;

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {filtered.map((item) => (
        <figure key={item.author} className="border border-border bg-card p-6">
          <blockquote className="font-display text-[1.2rem] leading-[1.5] text-foreground/85">
            “{item.quote}”
          </blockquote>
          <figcaption className="mt-4 text-sm text-foreground/55">
            {item.author}
            {item.detail ? ` · ${item.detail}` : ""}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}