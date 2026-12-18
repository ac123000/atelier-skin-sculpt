import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { POLICIES } from "@/lib/content";
import { STUDIO } from "@/lib/site";

export const Route = createFileRoute("/_site/terms")({
  head: () => ({
    meta: [{ title: "Terms of Service | Atelier Sculpt + Skin" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageHero house="Legal" title="Terms of service" compact />
      <section className="shell py-12 md:py-16">
        <div className="max-w-3xl space-y-10">
          <p className="text-sm text-foreground/55">
            Last updated December 2026. These terms cover both houses: Atelier Skin
            (facials) and Atelier Sculpt (Pilates).
          </p>

          <div>
            <h2 className="display text-xl">Two houses, two agreements</h2>
            <p className="mt-3 text-[0.975rem] leading-[1.8] text-foreground/70">
              Facials and Pilates are separate services with separate pricing,
              booking calendars and policies. Booking a facial does not create a
              Pilates membership, and a Pilates membership or class pack does not
              include facials. Credits from one house cannot be used in the other.
            </p>
          </div>

          <div>
            <h2 className="display text-xl">Facials</h2>
            <p className="mt-3 text-[0.975rem] leading-[1.8] text-foreground/70">
              Facials at Atelier Skin are cosmetic services, not medical treatment.
              We will ask about pregnancy, allergies, medications and active skin
              conditions before treatment, and we may decline or adjust a treatment
              where it would not be safe. Results vary by skin and by home care.
            </p>
          </div>

          <div>
            <h2 className="display text-xl">Pilates</h2>
            <p className="mt-3 text-[0.975rem] leading-[1.8] text-foreground/70">
              Pilates is physical activity. Tell your trainer about injuries,
              surgeries and pregnancy before your session. Follow instructions and
              stop if something hurts. Atelier Sculpt is not a medical provider and
              does not diagnose or treat injuries.
            </p>
          </div>

          <div>
            <h2 className="display text-xl">{POLICIES.skin.title}</h2>
            <ul className="mt-3 space-y-2 text-[0.975rem] leading-[1.8] text-foreground/70">
              {POLICIES.skin.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="display text-xl">{POLICIES.private.title}</h2>
            <ul className="mt-3 space-y-2 text-[0.975rem] leading-[1.8] text-foreground/70">
              {POLICIES.private.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="display text-xl">{POLICIES.mat.title}</h2>
            <ul className="mt-3 space-y-2 text-[0.975rem] leading-[1.8] text-foreground/70">
              {POLICIES.mat.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="display text-xl">Payment</h2>
            <p className="mt-3 text-[0.975rem] leading-[1.8] text-foreground/70">
              Treatments, sessions, classes, packs and memberships are paid online
              when you book. Payment is taken at checkout, and this site does not
              store card details. The current checkout is a test: no card is
              charged.
            </p>
          </div>

          <div>
            <h2 className="display text-xl">Photography</h2>
            <p className="mt-3 text-[0.975rem] leading-[1.8] text-foreground/70">
              We photograph the studio and, occasionally, classes. We will ask before
              any image of you is published, and before and after skin images are
              published only with written consent.
            </p>
          </div>

          <div>
            <h2 className="display text-xl">Contact</h2>
            <p className="mt-3 text-[0.975rem] leading-[1.8] text-foreground/70">
              Questions about these terms: email{" "}
              <a href={`mailto:${STUDIO.email}`} className="text-rose">
                {STUDIO.email}
              </a>
              , text {STUDIO.phoneDisplay}, or write to {STUDIO.street},{" "}
              {STUDIO.city}, {STUDIO.state} {STUDIO.zip}. These terms are governed by
              the laws of the State of California.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}