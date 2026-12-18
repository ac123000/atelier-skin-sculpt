import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/images";
import { track } from "@/lib/tracking";

const CARDS = [
  {
    key: "skin",
    house: "Atelier Skin",
    tone: "rose",
    title: "The facial bar",
    image: IMAGES.facialTreatment,
    alt: "An esthetician applying serum during a facial at Atelier Skin",
    copy: "HydraFacials and custom facials, downstairs. Every facial starts with a skin consultation. $49 facials through December 30.",
    cta: "Book a facial",
    to: "/book/facial",
    note: "Facials are booked separately from Pilates.",
  },
  {
    key: "sculpt",
    house: "Atelier Sculpt",
    tone: "gold",
    title: "The Pilates studio",
    image: IMAGES.sculptHero,
    alt: "Reformer machines in the dimly lit Atelier Sculpt studio",
    copy: "Book a private reformer session, or sweat it out in a heated mat class upstairs. Either way, you'll work hard.",
    cta: "Book a session",
    to: "/pricing",
    hash: "sculpt",
    note: "Memberships and packs cover Pilates only.",
  },
];

export function SplitChoice() {
  return (
    <section className="shell py-14 md:py-20" aria-labelledby="choose-your-house">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="choose-your-house" className="display text-[clamp(1.6rem,3vw,2.2rem)]">
          Choose your house
        </h2>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {CARDS.map((card) => (
          <article
            key={card.key}
            className="group flex flex-col border border-border bg-card transition-colors hover:border-foreground/25"
          >
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image
                src={card.image}
                alt={card.alt}
                className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span
                className={`absolute left-0 top-0 border-b border-r border-border bg-background/90 px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.24em] backdrop-blur ${
                  card.tone === "rose" ? "text-rose" : "text-gold"
                }`}
              >
                {card.house}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <h3 className="display text-[clamp(1.7rem,3vw,2.4rem)]">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">{card.copy}</p>
              <p className="mt-4 text-xs text-foreground/45">{card.note}</p>
              <div className="mt-auto pt-7">
                <Link
                  to={card.to}
                  hash={card.hash}
                  onClick={() =>
                    track("house_select", { house: card.house, source_page: "home" })
                  }
                  className="btn btn-solid w-full"
                  aria-label={`${card.cta} at ${card.house}`}
                >
                  {card.cta}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}