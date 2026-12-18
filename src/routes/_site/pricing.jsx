import { useEffect } from "react";
import { Link, createFileRoute, useRouterState } from "@tanstack/react-router";
import { SectionHeading, DisclaimerLine } from "@/components/site/SectionHeading";
import { BuyOnlineDialog } from "@/components/pricing/BuyOnlineDialog";
import { useServices } from "@/hooks/useCatalog";
import { POLICIES } from "@/lib/content";
import { HOUSE } from "@/lib/site";
import { track } from "@/lib/tracking";

export const Route = createFileRoute("/_site/pricing")({
  head: () => ({
    meta: [
      { title: "Reservation | Facials and Pilates in Palo Alto" },
      {
        name: "description",
        content:
          "Skin reservation for HydraFacial and custom facials, and Sculpt reservation for private reformer sessions, heated mat classes, packs and memberships.",
      },
    ],
  }),
  component: PricingPage,
});

function PriceRow({ item, children }) {
  const meta = [
    item.duration_minutes ? `${item.duration_minutes} min` : null,
    item.price_unit,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border py-4 last:border-b-0">
      <div className="min-w-[12rem] flex-1">
        <p className="font-display text-lg uppercase tracking-[0.06em]">{item.name}</p>
        {meta ? <p className="mt-1 text-xs text-foreground/55">{meta}</p> : null}
      </div>
      <div className="flex items-center gap-4">
        <p className="font-display text-xl">${item.price}</p>
        {children}
      </div>
    </div>
  );
}

function PolicyBlock({ policy }) {
  return (
    <div className="border border-border bg-card p-6">
      <p className="eyebrow">{policy.title}</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/65">
        {policy.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function PricingPage() {
  const services = useServices();
  const hash = useRouterState({ select: (state) => state.location.hash });

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  const facials = services.filter((service) => service.category === "facial");
  const addons = services.filter((service) => service.category === "facial_addon");
  const privates = services.filter((service) => service.category === "private");
  const privatePacks = services.filter(
    (service) => service.category === "pack" && service.name.toLowerCase().includes("private")
  );
  const matClasses = services.filter((service) => service.category === "mat");
  const matPacks = services.filter(
    (service) => service.category === "pack" && service.name.toLowerCase().includes("mat")
  );
  const memberships = services.filter((service) => service.category === "membership");

  return (
    <>
      <h1 className="sr-only">Reservation</h1>

      <section id="skin" className="shell scroll-mt-24 py-14 md:py-20">
        <SectionHeading
          house="Atelier Skin"
          tone="skin"
          title="Skin reservation"
          lede="Every facial includes a consultation and a written home-care plan. Add-ons are optional."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="border border-border bg-card px-6 py-2">
            {facials.map((item) => (
              <PriceRow key={item.name} item={item}>
                <Link to="/book/facial" className="btn btn-outline btn-sm w-[7.5rem]">
                  Book
                </Link>
              </PriceRow>
            ))}
            {addons.map((item) => (
              <PriceRow key={item.name} item={item} />
            ))}
          </div>

          <div className="space-y-4">
            <div className="border border-border bg-card p-6">
              <p className="eyebrow text-rose">Book a facial</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                Choose your treatment, then pay online to hold your appointment.
              </p>
              <Link
                to="/book/facial"
                onClick={() =>
                  track("cta_click", {
                    house: "skin",
                    service: "book-facial",
                    source_page: "pricing",
                  })
                }
                className="btn btn-solid mt-5 w-full"
              >
                Book a facial
              </Link>
            </div>
            <PolicyBlock policy={POLICIES.skin} />
          </div>
        </div>

        <DisclaimerLine>{HOUSE.skin.disclaimer}</DisclaimerLine>
      </section>

      <section id="sculpt" className="scroll-mt-24 border-t border-border bg-secondary/30 py-14 md:py-20">
        <div className="shell">
          <SectionHeading
            house="Atelier Sculpt"
            tone="sculpt"
            title="Sculpt reservation"
            lede="Private sessions, heated mat classes, packs and the unlimited membership. Memberships and packs cover Pilates only."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="border border-border bg-card px-6 py-2">
              <p className="eyebrow pt-4">Private sessions</p>
              {privates.map((item) => (
                <PriceRow key={item.name} item={item}>
                  <Link to="/book/private" className="btn btn-outline btn-sm w-[7.5rem]">
                    Book
                  </Link>
                </PriceRow>
              ))}
              <p className="eyebrow pt-6">Private packages</p>
              {privatePacks.map((item) => (
                <PriceRow key={item.name} item={item}>
                  <BuyOnlineDialog pack={item} house="sculpt" />
                </PriceRow>
              ))}
            </div>

            <div className="border border-border bg-card px-6 py-2">
              <p className="eyebrow pt-4">Group mat classes</p>
              {matClasses.map((item) => (
                <PriceRow key={item.name} item={item}>
                  <Link to="/book/mat" className="btn btn-outline btn-sm w-[7.5rem]">
                    Book
                  </Link>
                </PriceRow>
              ))}
              <p className="eyebrow pt-6">Class packs</p>
              {matPacks.map((item) => (
                <PriceRow key={item.name} item={item}>
                  <BuyOnlineDialog pack={item} house="sculpt" />
                </PriceRow>
              ))}
              {memberships.map((item) => (
                <PriceRow key={item.name} item={item}>
                  <BuyOnlineDialog pack={item} house="sculpt" />
                </PriceRow>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <PolicyBlock policy={POLICIES.sculpt} />
          </div>

          <DisclaimerLine>{HOUSE.sculpt.disclaimer}</DisclaimerLine>
        </div>
      </section>
    </>
  );
}