import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { track } from "@/lib/tracking";
import { FieldSelect } from "@/components/site/FieldSelect";

const TOPICS = ["Facials", "Private Pilates", "Mat Classes", "Careers", "Other"];

export function ContactForm({ defaultTopic = "Facials" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: defaultTopic,
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await base44.entities.ContactMessage.create(form);
      track("contact_submit", { house: form.topic, source_page: "contact" });
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Your note did not send. Please try again or text us.");
    }
  }

  if (status === "done") {
    return (
      <div className="border border-border bg-card p-7">
        <p className="eyebrow text-rose">Message sent</p>
        <p className="mt-3 font-display text-2xl uppercase tracking-[0.08em]">
          Thank you
        </p>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">
          Your note is with the {form.topic.toLowerCase()} team. We answer within
          one business day, usually sooner.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-border bg-card p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="contact-name">
            Name
          </label>
          <input
            id="contact-name"
            className="field"
            value={form.name}
            onChange={set("name")}
            required
            autoComplete="name"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="contact-email">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            className="field"
            value={form.email}
            onChange={set("email")}
            required
            autoComplete="email"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="contact-topic">
            What is this about?
          </label>
          <FieldSelect
            id="contact-topic"
            value={form.topic}
            onValueChange={(value) => setForm({ ...form, topic: value })}
            options={TOPICS}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="contact-message">
            Message
          </label>
          <textarea
            id="contact-message"
            className="field min-h-[140px]"
            value={form.message}
            onChange={set("message")}
            required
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
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}