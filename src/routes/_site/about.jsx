import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CareersForm } from "@/components/site/CareersForm";
import { IMAGES } from "@/lib/images";
import { ROLES } from "@/lib/content";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "Careers | Atelier Sculpt + Skin, Palo Alto" },
      {
        name: "description",
        content:
          "Now hiring Pilates instructors, an esthetician, front desk and studio management at Atelier in downtown Palo Alto. Two houses, one standard.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        title="Work at Atelier"
        lede="We're growing, and we need help. We're looking for Pilates instructors, an esthetician for the facial bar, and front desk staff. Sound like you? Get in touch."
        image={IMAGES.studioInterior}
        imageAlt="The Atelier studio interior with dark wood floors and gold mirrors"
        tight
      >
        <div className="mt-7">
          <Link to="/about" hash="apply" className="btn btn-solid">
            Apply now
          </Link>
        </div>
      </PageHero>

      <section className="border-b border-border bg-secondary/40 py-10 md:py-14">
        <div className="shell">
          <SectionHeading house="Open roles" title="What we are looking for" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {ROLES.map((role) => (
              <article key={role.title} className="border border-border bg-card p-6">
                <h3 className="display text-xl">{role.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                  {role.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="shell py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            house="Apply"
            title="Tell us about you"
            lede="One form for every role. Choose the role you are applying for and attach a resume if you have one."
          />
          <CareersForm />
        </div>
      </section>
    </>
  );
}