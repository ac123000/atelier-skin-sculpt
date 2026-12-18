import { Link } from "@tanstack/react-router";

export function SectionHeading({ house, title, lede, tone, align = "left" }) {
  const toneClass = tone === "skin" ? "text-rose" : tone === "sculpt" ? "text-gold" : "";

  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {house ? <p className={`eyebrow ${toneClass}`}>{house}</p> : null}
      <h2 className="display mt-3 text-[clamp(1.85rem,4vw,2.9rem)]">{title}</h2>
      {lede ? (
        <p className="mt-4 text-[0.975rem] leading-[1.75] text-foreground/70">{lede}</p>
      ) : null}
    </div>
  );
}

export function HouseLabel({ house, tone }) {
  const toneClass = tone === "skin" ? "text-rose" : tone === "sculpt" ? "text-gold" : "";
  return (
    <p className={`eyebrow flex items-center gap-2 ${toneClass}`}>
      <span aria-hidden="true" className="inline-block h-px w-6 bg-current opacity-60" />
      {house}
    </p>
  );
}

export function DisclaimerLine({ children }) {
  if (!children) return null;
  return (
    <p className="mt-6 border-l border-border pl-4 text-xs leading-relaxed text-foreground/55">
      {children}
    </p>
  );
}

export function TextLink({ to, hash, children }) {
  return (
    <Link to={to} hash={hash} className="text-link">
      {children}
    </Link>
  );
}