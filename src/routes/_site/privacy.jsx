import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { STUDIO } from "@/lib/site";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({
    meta: [{ title: "Privacy Policy | Atelier Sculpt + Skin" }],
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    title: "What we collect",
    body: "When you join our list we store your name, email, phone number and which house you are interested in. When you send a message we store your name, email, topic and message. When you apply for a job we store your name, contact details, the role, your experience and any resume you attach. When you use our booking pages we store which treatment you selected and which payment option you chose. We never collect or store card numbers, expiry dates or security codes on this site.",
  },
  {
    title: "Why we collect it",
    body: "To answer your message, to hold your place or follow up on a booking, to review job applications, and to measure whether the site is doing its job. We also count anonymous interactions on the site, such as which pages are visited and which buttons are used, so we can improve them.",
  },
  {
    title: "Who sees it",
    body: "The Atelier team, and the service providers we use to run the studio: our booking platform, our email provider and our website host. We do not sell your details, and we do not share them for anyone else's marketing.",
  },
  {
    title: "How long we keep it",
    body: "Waitlist entries and enquiries are kept for two years. Job applications are kept for twelve months. Booking records are kept as long as your client file is active, plus the period our booking platform requires.",
  },
  {
    title: "Your choices",
    body: "You can ask us to send you a copy of what we hold, correct it, or delete it. Email us and we will action it within 30 days. You can unsubscribe from any list email using the link at the bottom.",
  },
  {
    title: "Photographs",
    body: "We publish before and after images only with written client consent, and you can withdraw that consent at any time.",
  },
  {
    title: "Cookies and local storage",
    body: "The site stores small amounts of data in your browser to keep the page working properly and to remember your preferences. It does not use advertising cookies.",
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHero house="Legal" title="Privacy policy" compact />
      <section className="shell py-12 md:py-16">
        <div className="max-w-3xl space-y-10">
          <p className="text-sm text-foreground/55">
            Last updated December 2026. This policy covers ateliersculpt.com and both
            houses, Atelier Skin and Atelier Sculpt.
          </p>
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="display text-xl">{section.title}</h2>
              <p className="mt-3 text-[0.975rem] leading-[1.8] text-foreground/70">
                {section.body}
              </p>
            </div>
          ))}
          <div>
            <h2 className="display text-xl">Contact</h2>
            <p className="mt-3 text-[0.975rem] leading-[1.8] text-foreground/70">
              {STUDIO.street}, {STUDIO.city}, {STUDIO.state} {STUDIO.zip}. Email{" "}
              <a href={`mailto:${STUDIO.email}`} className="text-rose">
                {STUDIO.email}
              </a>{" "}
              or text {STUDIO.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}