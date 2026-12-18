import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { FAQ_GROUPS } from "@/lib/content";
import { STUDIO } from "@/lib/site";

export const Route = createFileRoute("/_site/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | Atelier Sculpt + Skin, Palo Alto" },
      {
        name: "description",
        content:
          "Are facials and Pilates separate? What to bring to a heated mat class? Cancellation policies and everything else, answered.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero
        house="Answers"
        title="Questions"
        lede="The things people ask before their first visit, grouped by house."
        compact
      >
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {FAQ_GROUPS.map((group) => (
            <Link key={group.id} to="/faq" hash={group.id} className="text-link">
              {group.title}
            </Link>
          ))}
        </div>
      </PageHero>

      <section className="shell py-14 md:py-20">
        <FaqAccordion groups={FAQ_GROUPS} />
        <div className="mt-12 border border-border bg-card p-7">
          <p className="eyebrow">Still unsure?</p>
          <p className="mt-3 max-w-xl text-sm leading-[1.75] text-foreground/70">
            Text {STUDIO.phoneDisplay} or send a note. We would rather answer a
            question than have you guess.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            <a href={STUDIO.smsHref} className="text-link">
              Text the studio
            </a>
            <Link to="/contact" className="text-link">
              Contact form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}