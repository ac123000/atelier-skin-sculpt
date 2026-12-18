import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }) {
  return (
    <Link
      to="/"
      aria-label="Atelier home"
      className={`inline-flex flex-col leading-none ${className}`}
    >
      <span className="font-display text-[1.6rem] uppercase tracking-[0.34em] text-foreground">
        Atelier
      </span>
      <span className="mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.4em] text-muted-foreground">
        Sculpt + Skin
      </span>
    </Link>
  );
}