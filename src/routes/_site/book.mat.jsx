import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { DisclaimerLine } from "@/components/site/SectionHeading";
import { useClassSessions, useServices } from "@/hooks/useCatalog";
import { HOUSE, STUDIO } from "@/lib/site";

export const Route = createFileRoute("/_site/book/mat")({
  head: () => ({
    meta: [
      { title: "Book a Mat Class | Atelier Sculpt, Palo Alto" },
      {
        name: "description",
        content:
          "Book a heated Power Pilates Hot or TFR Mat class at Atelier Sculpt in downtown Palo Alto.",
      },
    ],
  }),
  component: BookMatPage,
});

function BookMatPage() {
  const services = useServices();
  const sessions = useClassSessions();
  const classes = services.filter((service) => service.category === "mat");

  return (
    <>
      <PageHero
        house="Atelier Sculpt — group classes"
        tone="sculpt"
        title="Book a mat class"
        lede="Pick the class you want, then a time from this week's calendar. Pay online."
        compact
      />

      <section className="shell py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <BookingFlow
            house="sculpt"
            services={classes}
            sessions={sessions}
            source="book-mat"
            intro="Heated classes, 45 to 50 minutes. Mats and towels are provided; bring water."
            footer={
              <div className="mt-5 border border-border bg-card p-5">
                <p className="eyebrow">See the week first</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                  The full weekly calendar, including class times and spots left,
                  lives on the schedule page.
                </p>
                <Link to="/schedule" className="text-link mt-3 inline-flex">
                  Class schedule
                </Link>
              </div>
            }
          />

          <aside className="space-y-4">
            <div className="border border-border bg-card p-6">
              <p className="eyebrow text-gold">Booking policy</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/65">
                <li>Cancel 4 hours before class to keep your credit.</li>
                <li>Arrive ten minutes early for your first class.</li>
                <li>Grip socks help; we have a pair you can borrow.</li>
              </ul>
            </div>
            <div className="border border-border bg-card p-6">
              <p className="eyebrow">Text to book</p>
              <a href={STUDIO.smsHref} className="mt-2 block font-display text-2xl text-rose">
                {STUDIO.phoneDisplay}
              </a>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                The front desk will send this week's times.
              </p>
            </div>
          </aside>
        </div>
        <DisclaimerLine>{HOUSE.sculpt.disclaimer}</DisclaimerLine>
      </section>
    </>
  );
}