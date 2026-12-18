import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { DisclaimerLine } from "@/components/site/SectionHeading";
import { useServices } from "@/hooks/useCatalog";
import { HOUSE, STUDIO } from "@/lib/site";

export const Route = createFileRoute("/_site/book/facial")({
  head: () => ({
    meta: [
      { title: "Book a Facial | Atelier Skin, Palo Alto" },
      {
        name: "description",
        content:
          "Book a HydraFacial or custom facial at Atelier Skin in downtown Palo Alto. No membership needed.",
      },
    ],
  }),
  component: BookFacialPage,
});

function BookFacialPage() {
  const services = useServices();
  const facials = services.filter((service) => service.category === "facial");
  const addons = services.filter((service) => service.category === "facial_addon");

  return (
    <>
      <PageHero
        house="Atelier Skin"
        tone="skin"
        title="Book a facial"
        lede="Choose your treatment, then pay online to hold your appointment."
        compact
      />

      <section className="shell py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <BookingFlow
            house="skin"
            services={facials}
            addons={addons}
            source="book-facial"
            intro="Every facial includes a consultation and a written home-care plan."
          />

          <aside className="space-y-4">
            <div className="border border-border bg-card p-6">
              <p className="eyebrow text-rose">Booking policy</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/65">
                <li>24 hours notice to cancel or reschedule.</li>
                <li>Arrive with clean skin if you can.</li>
                <li>Tell us about pregnancy, allergies or active skin conditions.</li>
              </ul>
            </div>
            <div className="border border-border bg-card p-6">
              <p className="eyebrow">Text to book</p>
              <a
                href={STUDIO.smsHref}
                className="mt-2 block font-display text-2xl text-rose hover:opacity-80"
              >
                {STUDIO.phoneDisplay}
              </a>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                The front desk books texts into the same calendar.
              </p>
            </div>
          </aside>
        </div>
        <DisclaimerLine>{HOUSE.skin.disclaimer}</DisclaimerLine>
      </section>
    </>
  );
}