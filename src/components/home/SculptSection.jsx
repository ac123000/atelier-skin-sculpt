import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { SectionHeading, DisclaimerLine } from "@/components/site/SectionHeading";
import { FormatCard } from "@/components/home/FormatCard";
import { IMAGES } from "@/lib/images";
import { HOUSE } from "@/lib/site";
import { track } from "@/lib/tracking";

const FORMATS = [
  {
    name: "Power Pilates Hot",
    copy: "Full-body, heated, upstairs studio. Strong, continuous work with light props.",
    meta: "50 min · heated",
  },
  {
    name: "TFR Mat",
    copy: "Heated mat choreography licensed from The Full Routine. Music-led and precise.",
    meta: "45 min · heated",
  },
  {
    name: "Private + duet reformer",
    copy: "One-on-one or two-to-one on the reformer, programmed around your goal.",
    meta: "55 min · by appointment",
  },
];

export function SculptSection() {
  return (
    <section id="sculpt" className="border-t border-border py-16 md:py-24">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              house="Atelier Sculpt"
              tone="sculpt"
              title="Not your average Pilates"
              lede="Book a private reformer session, or sweat it out in a heated mat class upstairs. Either way, you'll work hard."
            />
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to="/book/mat"
                onClick={() => track("cta_click", { house: "sculpt", service: "book-mat", source_page: "home-sculpt" })}
                className="btn btn-solid"
                aria-label="Book a mat class at Atelier Sculpt"
              >
                Book a mat class
              </Link>
              <Link to="/pricing" hash="sculpt" className="text-link">
                Book a session
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-border">
            <Image
              src={IMAGES.matStudio}
              alt="Mats laid out in the heated Atelier Sculpt mat studio"
              className="h-full w-full"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {FORMATS.map((format) => (
            <FormatCard
              key={format.name}
              name={format.name}
              meta={format.meta}
              copy={format.copy}
            />
          ))}
        </div>

        <DisclaimerLine>{HOUSE.sculpt.disclaimer}</DisclaimerLine>
      </div>
    </section>
  );
}