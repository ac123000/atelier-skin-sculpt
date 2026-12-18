import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { DisclaimerLine } from "@/components/site/SectionHeading";
import { useServices } from "@/hooks/useCatalog";
import { HOUSE, STUDIO } from "@/lib/site";

export const Route = createFileRoute("/_site/book/private")({
  head: () => ({
    meta: [
      { title: "Book a Private Session | Atelier Sculpt, Palo Alto" },
      {
        name: "description",
        content:
          "Book a private or duet reformer session with a professional Pilates instructor at Atelier Sculpt in downtown Palo Alto.",
      },
    ],
  }),
  component: BookPrivatePage,
});

function BookPrivatePage() {
  const services = useServices();
  const sessions = services.filter((service) => service.category === "private");

  return (
    <>
      <PageHero
        house="Atelier Sculpt — private sessions"
        tone="sculpt"
        title="Book a private session"
        lede="Private or duet reformer training with professional Pilates instructors. Pay online."
        compact
      />

      <section className="shell py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <BookingFlow
            house="sculpt"
            services={sessions}
            source="book-private"
            intro="Your first session includes an assessment. Duets are booked by request so we can match levels."
          />

          <aside className="space-y-4">
            <div className="border border-border bg-card p-6">
              <p className="eyebrow text-gold">Booking policy</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/65">
                <li>24 hours notice to cancel or reschedule.</li>
                <li>Packs expire three months (5) or six months (10).</li>
                <li>Wear something you can move in; grip socks help.</li>
              </ul>
            </div>
            <div className="border border-border bg-card p-6">
              <p className="eyebrow">Questions first?</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                Tell your instructor about injuries, pregnancy or goals before you book.
              </p>
              <Link
                to="/contact"
                search={{ topic: "Private Pilates" }}
                className="text-link mt-4 inline-flex"
              >
                Ask a question
              </Link>
            </div>
            <div className="border border-border bg-card p-6">
              <p className="eyebrow">Text to book</p>
              <a href={STUDIO.smsHref} className="mt-2 block font-display text-2xl text-rose">
                {STUDIO.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
        <DisclaimerLine>{HOUSE.sculpt.disclaimer}</DisclaimerLine>
      </section>
    </>
  );
}