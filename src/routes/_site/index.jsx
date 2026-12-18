import { createFileRoute } from "@tanstack/react-router";
import { PromoBanner } from "@/components/site/PromoBanner";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Hero } from "@/components/home/Hero";
import { SplitChoice } from "@/components/home/SplitChoice";
import { SkinSection } from "@/components/home/SkinSection";
import { SculptSection } from "@/components/home/SculptSection";
import { ComingSoon } from "@/components/home/Testimonials";
import { WaitlistForm } from "@/components/site/WaitlistForm";
import { usePromo, useServices } from "@/hooks/useCatalog";
import { STUDIO } from "@/lib/site";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Facials and Pilates in Palo Alto | Atelier Skin & Atelier Sculpt" },
      {
        name: "description",
        content:
          "Two studios, one address in downtown Palo Alto. Atelier Skin is our facial bar, Atelier Sculpt is our private and group Pilates studio. Book either one on its own.",
      },
    ],
  }),
  component: HomePage,
});

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "Atelier Sculpt + Skin",
  description:
    "A facial bar and a Pilates studio sharing one address in downtown Palo Alto.",
  telephone: "+1-650-445-0881",
  email: STUDIO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: STUDIO.street,
    addressLocality: STUDIO.city,
    addressRegion: STUDIO.state,
    postalCode: STUDIO.zip,
    addressCountry: "US",
  },
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Facials at Atelier Skin" },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Private reformer Pilates at Atelier Sculpt",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Heated group mat Pilates at Atelier Sculpt",
      },
    },
  ],
};

function HomePage() {
  const promo = usePromo();
  const services = useServices();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <PromoBanner promo={promo} />
      <Hero />
      <SplitChoice />

      <section className="border-y border-border bg-secondary/40">
        <div className="shell py-10 text-center md:py-12">
          <p className="mx-auto max-w-3xl font-display text-[clamp(1.25rem,2.6vw,1.75rem)] leading-[1.5] text-foreground/85">
            Atelier Sculpt is the Pilates studio upstairs. Atelier Skin is the facial
            bar downstairs. Same address, same standard;{" "}
            <span className="text-rose">book whichever room you came for.</span>
          </p>
        </div>
      </section>

      <SkinSection services={services} />
      <SculptSection />
      <ComingSoon />

      <section id="waitlist" className="scroll-mt-24 border-t border-border py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            house="Be the first to know"
            title="Join the list"
            lede="New treatments, class changes and the 2027 massage and stretch rooms. Tell us which house you care about and we will only send that."
          />
          <WaitlistForm />
        </div>
      </section>
    </>
  );
}