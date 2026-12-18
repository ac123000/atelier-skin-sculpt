export function FormatCard({ name, meta, copy }) {
  return (
    <article className="border border-border bg-card p-6">
      <h3 className="display text-xl">{name}</h3>
      {meta ? <p className="eyebrow mt-2">{meta}</p> : null}
      <p className="mt-3 text-sm leading-relaxed text-foreground/70">{copy}</p>
    </article>
  );
}