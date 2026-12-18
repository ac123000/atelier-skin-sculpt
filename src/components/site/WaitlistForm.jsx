import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { STUDIO } from "@/lib/site";
import { track } from "@/lib/tracking";
import { FieldSelect } from "@/components/site/FieldSelect";

const INTERESTS = ["Facials", "Pilates", "Both", "Massage & stretch"];

export function WaitlistForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "Facials",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await base44.entities.WaitlistSignup.create({
        ...form,
        source_page:
          typeof window === "undefined" ? "" : window.location.pathname,
      });
      track("waitlist_submit", { house: form.interest, source_page: "waitlist" });
      setStatus("done");
    } catch {
      setStatus("error");
      setError("We could not save that just now. Try again, or text us and we will add you.");
    }
  }

  if (status === "done") {
    return (
      <div className="border border-border bg-card p-7">
        <p className="eyebrow text-rose">You are on the list</p>
        <p className="mt-3 font-display text-2xl uppercase tracking-[0.08em]">
          Thank you, {form.name.split(" ")[0] || "friend"}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">
          We will email {form.email} with opening times and offers for{" "}
          {form.interest.toLowerCase()}. If you would rather book now, text{" "}
          <a href={STUDIO.smsHref} className="text-rose">
            {STUDIO.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-border bg-card p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="waitlist-name">
            Name
          </label>
          <input
            id="waitlist-name"
            className="field"
            value={form.name}
            onChange={set("name")}
            required
            autoComplete="name"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="waitlist-email">
            Email
          </label>
          <input
            id="waitlist-email"
            type="email"
            className="field"
            value={form.email}
            onChange={set("email")}
            required
            autoComplete="email"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="waitlist-phone">
            Phone (optional)
          </label>
          <input
            id="waitlist-phone"
            type="tel"
            className="field"
            value={form.phone}
            onChange={set("phone")}
            autoComplete="tel"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="waitlist-interest">
            I am interested in
          </label>
          <FieldSelect
            id="waitlist-interest"
            value={form.interest}
            onValueChange={(value) => setForm({ ...form, interest: value })}
            options={INTERESTS}
          />
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn btn-solid mt-6 w-full sm:w-auto"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Join the list"}
      </button>
      <p className="mt-4 text-xs text-foreground/45">
        No membership, no obligation. We only email when there is something worth
        telling you.
      </p>
    </form>
  );
}