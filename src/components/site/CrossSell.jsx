import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CrossSell({ house }) {
  const isSkinPage = house === "skin";
  const target = isSkinPage
    ? {
        label: "Atelier Sculpt",
        tone: "text-gold",
        title: "Private reformer and heated mat classes",
        copy: "Our Pilates studio is through the same door. Memberships and class packs cover Pilates only.",
        to: "/pricing",
        hash: "sculpt",
        cta: "Book a session",
      }
    : {
        label: "Atelier Skin",
        tone: "text-rose",
        title: "The facial bar upstairs",
        copy: "HydraFacial and custom facials, booked on their own. No membership needed.",
        to: "/book/facial",
        cta: "Book a facial",
      };

  return (
    <section className="shell py-14 md:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <div>
          <p className={`eyebrow ${target.tone}`}>Also at our studio</p>
          <h2 className="display mt-3 text-[clamp(1.5rem,3vw,2.15rem)]">{target.title}</h2>
          <p className="mt-3 max-w-[46ch] text-[0.95rem] leading-[1.7] text-foreground/60">
            {target.copy}
          </p>
        </div>
        <Link to={target.to} hash={target.hash} className="text-link flex-none md:mb-1">
          {target.cta}
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}