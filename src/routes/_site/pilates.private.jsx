import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading, DisclaimerLine } from "@/components/site/SectionHeading";
import { CrossSell } from "@/components/site/CrossSell";
import { useServices } from "@/hooks/useCatalog";
import { IMAGES } from "@/lib/images";
import { HOUSE } from "@/lib/site";
import { track } from "@/lib/tracking";

export const Route = createFileRoute("/_site/pilates/private")({
  head: () => ({
    meta: [
      { title: "Private Reformer Pilates Palo Alto | Atelier Sculpt" },
      {
        name: "description",
        content:
          "One-on-one and duet reformer training in downtown Palo Alto. Session prices and packages.",
      },
    ],
  }),
  component: PrivatePilatesPage,
});

function PrivatePilatesPage() {
  const services = useServices();

  const sessions = services.filter((service) => service.category === "private");
  const packs = services.filter(
    (service) => service.category === "pack" && service.name.toLowerCase().includes("private")
  );

  return (
    <>
      <PageHero
        house="Atelier Sculpt — private sessions"
        tone="sculpt"
        title="Private reformer Pilates"
        lede="One body, one machine, one trainer watching every rep. Private and duet sessions are built around your goal, whether that is coming back from injury, training through pregnancy, or finally holding a teaser."
        image={IMAGES.sculptHero}
        imageAlt="Reformer machines in the dimly lit Atelier Sculpt studio"
      >
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to="/book/private"
            onClick={() =>
              track("cta_click", {
                house: "sculpt",
                service: "book-private",
                source_page: "private",
              })
            }
            className="btn btn-solid"
            aria-label="Book a private session at Atelier Sculpt"
          >
            Book a private session
          </Link>
          <Link to="/contact" search={{ topic: "Private Pilates" }} className="text-link">
            Ask a question
          </Link>
        </div>
        <DisclaimerLine>{HOUSE.sculpt.disclaimer}</DisclaimerLine>
      </PageHero>

      <section className="shell py-14 md:py-20">
        <SectionHeading house="The sessions" tone="sculpt" title="Private and duet" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {sessions.map((service) => (
            <article key={service.name} className="border border-border bg-card p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="display text-2xl">{service.name}</h3>
                <p className="font-display text-2xl">${service.price}</p>
              </div>
              <p className="eyebrow mt-2">
                {service.duration_minutes} min · {service.price_unit}
              </p>
              <p className="mt-4 text-sm leading-[1.75] text-foreground/70">
                {service.description}
              </p>
              {service.includes && service.includes.length ? (
                <ul className="mt-4 space-y-1.5 text-sm text-foreground/60">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-foreground/55">
          Duets are booked by request so we can match levels.{" "}
          <Link to="/contact" search={{ topic: "Private Pilates" }} className="text-link">
            Ask about a duet
          </Link>
        </p>
      </section>

      {packs.length ? (
        <section className="border-y border-border bg-secondary/40 py-14 md:py-20">
          <div className="shell">
            <SectionHeading
              house="Packages"
              tone="sculpt"
              title="Train regularly"
              lede="Packs lower the per-session rate. Five packs last three months, ten packs last six."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {packs.map((pack) => (
                <article key={pack.name} className="border border-border bg-card p-7">
                  <h3 className="display text-xl">{pack.name}</h3>
                  <p className="mt-3 font-display text-3xl">${pack.price}</p>
                  <p className="eyebrow mt-2">{pack.price_unit}</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                    {pack.description}
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link to="/book/private" className="btn btn-solid btn-sm flex-1">
                      Book a session
                    </Link>
                    <Link to="/pricing" hash="sculpt" className="btn btn-outline btn-sm flex-1">
                      Buy a pack
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CrossSell house="sculpt" />
    </>
  );
}