import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ScheduleEmbed } from "@/components/pilates/ScheduleEmbed";
import { useSettings } from "@/hooks/useCatalog";
import { CLASS_TYPES } from "@/lib/content";
import { STUDIO } from "@/lib/site";

export const Route = createFileRoute("/_site/schedule")({
  head: () => ({
    meta: [
      { title: "Class Schedule | Atelier Sculpt, Palo Alto" },
      {
        name: "description",
        content:
          "The weekly group mat class schedule at Atelier Sculpt in downtown Palo Alto: Power Pilates Hot and TFR Mat.",
      },
    ],
  }),
  component: SchedulePage,
});

function SchedulePage() {
  const settings = useSettings();

  return (
    <>
      <PageHero
        house="Atelier Sculpt — group classes"
        tone="sculpt"
        title="Class schedule"
        lede="This calendar is group mat classes only. Facials and private reformer sessions are booked on separate calendars."
        compact
        divided={false}
      />

      <section className="shell py-12 md:py-16">
        <ScheduleEmbed embedUrl={settings.booking_mat_url} />
        <p className="mt-4 text-sm text-foreground/55">
          Questions about a class? Text{" "}
          <a href={STUDIO.smsHref} className="text-rose">
            {STUDIO.phoneDisplay}
          </a>
          .
        </p>
      </section>

      <section className="border-t border-border py-12 md:py-16">
        <div className="shell">
          <SectionHeading house="The classes" tone="sculpt" title="What is on the calendar" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {CLASS_TYPES.map((type) => (
              <article key={type.name} className="border border-border bg-card p-6">
                <h3 className="display text-xl">{type.name}</h3>
                <p className="eyebrow mt-2">
                  {type.duration} · {type.heat}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                  {type.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}