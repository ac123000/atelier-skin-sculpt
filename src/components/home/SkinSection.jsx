import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { SectionHeading, DisclaimerLine } from "@/components/site/SectionHeading";
import { FormatCard } from "@/components/home/FormatCard";
import { IMAGES } from "@/lib/images";
import { HOUSE } from "@/lib/site";
import { track } from "@/lib/tracking";

export function SkinSection({ services }) {
  const facials = services.filter((s) => s.category === "facial");

  return (
    <section id="skin" className="border-t border-border py-16 md:py-24">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              house="Atelier Skin"
              tone="skin"
              title="The facial bar is open"
              lede="HydraFacials and custom facials, downstairs. Every facial starts with a skin consultation. $49 facials through December 30."
            />
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to="/book/facial"
                onClick={() => track("cta_click", { house: "skin", service: "book-facial", source_page: "home-skin" })}
                className="btn btn-solid"
                aria-label="Book a facial at Atelier Skin"
              >
                Book a facial
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-border">
            <Image
              src={IMAGES.facialRoom}
              alt="The Atelier Skin treatment room with a gold mirror, towels and candles"
              className="h-full w-full"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {facials.slice(0, 3).map((service) => (
            <FormatCard
              key={service.name}
              name={service.name}
              meta={[
                service.duration_minutes ? `${service.duration_minutes} min` : null,
                service.price_unit,
              ]
                .filter(Boolean)
                .join(" · ")}
              copy={service.description}
            />
          ))}
        </div>

        <DisclaimerLine>{HOUSE.skin.disclaimer}</DisclaimerLine>
      </div>
    </section>
  );
}