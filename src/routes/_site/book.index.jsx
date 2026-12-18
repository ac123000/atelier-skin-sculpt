import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { BOOK_PATHS } from "@/lib/site";
import { track } from "@/lib/tracking";

export const Route = createFileRoute("/_site/book/")({
  head: () => ({
    meta: [
      { title: "Book | Atelier Skin and Atelier Sculpt" },
      {
        name: "description",
        content:
          "Book a facial at Atelier Skin, a private reformer session, or a heated mat class at Atelier Sculpt.",
      },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  return (
    <>
      <PageHero
        house="Two houses, one address"
        title="What are you booking?"
        lede="Each house keeps its own calendar. Pick the one you need and you will only see that house's times and prices."
        compact
      />

      <section className="shell py-14 md:py-20">
        <div className="grid gap-4 md:grid-cols-3">
          {BOOK_PATHS.map((path) => (
            <Link
              key={path.to}
              to={path.to}
              onClick={() =>
                track("booking_start", { house: path.house, service: path.label })
              }
              className="group flex flex-col border border-border bg-card p-7 transition-colors hover:border-foreground/30"
            >
              <p
                className={`eyebrow ${
                  path.house === "Atelier Skin" ? "text-rose" : "text-gold"
                }`}
              >
                {path.house}
              </p>
              <h2 className="display mt-3 text-2xl">{path.label}</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                {path.note}
              </p>
              <span className="mt-auto flex items-center gap-2 pt-7 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-foreground/80">
                Continue
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-foreground/55">
          Prefer to text? Message 650-445-0881 and the front desk will book you into
          the same calendar. Facials are booked separately and do not require a
          Pilates membership.
        </p>
      </section>
    </>
  );
}