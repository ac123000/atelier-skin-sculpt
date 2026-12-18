import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { useSettings } from "@/hooks/useCatalog";
import { track } from "@/lib/tracking";

export const Route = createFileRoute("/_site/purchase")({
  head: () => ({
    meta: [
      { title: "Purchase | Atelier Skin and Atelier Sculpt" },
      {
        name: "description",
        content:
          "Buy a facial, a Pilates pack or a membership at Atelier in downtown Palo Alto. Two houses, two checkout paths.",
      },
    ],
  }),
  component: PurchasePage,
});

function PurchasePage() {
  const settings = useSettings();

  const paths = [
    {
      key: "skin",
      house: "Atelier Skin",
      tone: "text-rose",
      title: "Facials",
      copy: "Book the facial you want and pay online to hold your appointment.",
      cta: "Book a facial",
      to: "/book/facial",
    },
    {
      key: "sculpt",
      house: "Atelier Sculpt",
      tone: "text-gold",
      title: "Packs and memberships",
      copy: "Class packs, private session packs and the unlimited mat membership. Pilates only.",
      cta: "See Pilates reservation",
      to: "/pricing",
      hash: "sculpt",
    },
  ];

  return (
    <>
      <PageHero
        house="Purchase"
        title="Two checkouts, one address"
        lede="Facials and Pilates are bought separately. Facials are booked and paid online in one step."
        compact
      />

      <section className="shell py-14 md:py-20">
        <div className="grid gap-4 md:grid-cols-2">
          {paths.map((path) => (
            <article key={path.key} className="flex flex-col border border-border bg-card p-7">
              <p className={`eyebrow ${path.tone}`}>{path.house}</p>
              <h2 className="display mt-3 text-2xl">{path.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                {path.copy}
              </p>
              <div className="mt-auto pt-7">
                <Link
                  to={path.to}
                  hash={path.hash}
                  onClick={() =>
                    track("cta_click", {
                      house: path.house,
                      service: "purchase",
                      source_page: "purchase",
                    })
                  }
                  className="btn btn-solid w-full"
                >
                  {path.cta}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {settings.booking_purchase_url ? (
          <p className="mt-6 text-sm text-foreground/60">
            Already have a booking account?{" "}
            <a
              href={settings.booking_purchase_url}
              className="text-link"
              target="_blank"
              rel="noreferrer"
            >
              Open the purchase page
            </a>
          </p>
        ) : (
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-foreground/55">
            Packs can be reserved from the reservation page and paid for online.
          </p>
        )}
      </section>
    </>
  );
}