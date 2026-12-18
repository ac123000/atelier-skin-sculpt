import { Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TestimonialCard } from "@/components/site/ServiceCard";

export function Testimonials({ items }) {
  return (
    <section className="border-t border-border py-16 md:py-20">
      <div className="shell">
        <SectionHeading
          house="Client notes"
          title="In their words"
          lede="One from the facial room, one from the reformer."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <TestimonialCard key={item.author} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ComingSoon() {
  return (
    <section className="border-t border-border py-16 md:py-20">
      <div className="shell">
        <div className="grid gap-8 border border-border bg-card p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <p className="eyebrow">Coming 2027</p>
            <h2 className="display mt-3 text-[clamp(1.8rem,4vw,2.8rem)]">
              Massage and stretch
            </h2>
            <p className="mt-4 max-w-xl text-[0.975rem] leading-[1.75] text-foreground/70">
              Two more rooms, one more way to recover. We are building out the
              treatment floor now. Join the list and you will hear about it first.
            </p>
          </div>
          <Link to="/" hash="waitlist" className="text-link">
            Join the list
          </Link>
        </div>
      </div>
    </section>
  );
}