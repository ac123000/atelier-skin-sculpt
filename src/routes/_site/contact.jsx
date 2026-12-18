import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageSquare } from "lucide-react";
import { Image } from "@/components/ui/image";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ContactForm } from "@/components/site/ContactForm";
import { STUDIO } from "@/lib/site";

export const Route = createFileRoute("/_site/contact")({
  validateSearch: (search) => ({
    topic: typeof search.topic === "string" ? search.topic : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact | Atelier Sculpt + Skin, Palo Alto" },
      {
        name: "description",
        content:
          "536 Ramona St, Palo Alto. Text 650-445-0881 or send a note to the facial bar or the Pilates studio.",
      },
    ],
  }),
  component: ContactPage,
});

const TOPIC_MAP = {
  Facials: "Facials",
  "Private Pilates": "Private Pilates",
  "Mat Classes": "Mat Classes",
  Careers: "Careers",
};

function ContactPage() {
  const { topic } = Route.useSearch();

  return (
    <>
      <section className="shell pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="grid gap-y-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-x-16 lg:gap-y-6">
          <div>
            <SectionHeading title="Leave us a note" />
            <div className="mt-6">
              <ContactForm defaultTopic={TOPIC_MAP[topic] || "Facials"} />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-start-2 lg:row-start-1">
            <div className="border border-border bg-card p-6">
              <p className="eyebrow flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                Studio
              </p>
              <a
                href={STUDIO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block font-display text-xl uppercase tracking-[0.1em] hover:text-foreground/80"
              >
                {STUDIO.street}
              </a>
              <p className="mt-1 text-sm text-foreground/60">
                {STUDIO.city}, {STUDIO.state} {STUDIO.zip}
              </p>
              <a
                href={STUDIO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-link mt-4 inline-flex"
              >
                Open in Maps
              </a>
            </div>

            <div className="border border-border bg-card p-6">
              <p className="eyebrow flex items-center gap-2">
                <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.5} />
                Text, call or email
              </p>
              <a href={STUDIO.smsHref} className="mt-3 block font-display text-2xl text-rose hover:opacity-80">
                {STUDIO.phoneDisplay}
              </a>
              <a
                href={`mailto:${STUDIO.email}`}
                className="mt-1 block text-sm text-foreground/65 hover:text-foreground"
              >
                {STUDIO.email}
              </a>
              <p className="mt-3 text-xs text-foreground/45">
                Texting is the fastest way to book or change a time.
              </p>
            </div>

            <div className="flex-1 border border-border bg-card p-6">
              <p className="eyebrow">Hours</p>
              {STUDIO.hours.map((entry) => (
                <p key={entry.label} className="mt-3 text-sm text-foreground/70">
                  <span className="text-foreground/90">{entry.label}</span>
                  <br />
                  {entry.value}
                </p>
              ))}
            </div>
          </div>

          <div className="overflow-hidden border border-border lg:col-start-1 lg:row-start-2">
            <Image
              src="https://base44.app/api/apps/6b2490d3d0e9968ace446d34/files/mp/public/6b2490d3d0e9968ace446d34/0bbcc5cf025fbd1c0299fa15f22353ed_atelier-sculpt-billboard.png"
              alt="Atelier Sculpt billboard"
              className="h-[280px] w-full"
            />
          </div>

          <div className="overflow-hidden border border-border lg:col-start-2 lg:row-start-2">
            <iframe
              title="Map to Atelier at 536 Ramona St, Palo Alto"
              src="https://www.google.com/maps?q=536+Ramona+St,+Palo+Alto,+CA+94301&output=embed"
              className="h-[280px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}