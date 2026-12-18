import { useState } from "react";
import { base44 } from "@/api/base44Client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { track } from "@/lib/tracking";

export function BuyOnlineDialog({ pack, house }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState("idle");

  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    try {
      await base44.entities.PackReservation.create({
        pack_name: pack.name,
        house,
        name: form.name,
        email: form.email,
        phone: form.phone,
        note: `$${pack.price} ${pack.price_unit || ""}`.trim(),
      });
      track("reserve_pack_submit", { house, service: pack.name });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          onClick={() => track("buy_online_click", { house, service: pack.name })}
          className="btn btn-outline btn-sm w-[7.5rem]"
        >
          Book
        </button>
      </DialogTrigger>
      <DialogContent className="border-border bg-card sm:max-w-md">
        <DialogHeader className="text-left">
          <p className="eyebrow text-rose">Online checkout is coming soon</p>
          <DialogTitle className="display mt-2 text-2xl">{pack.name}</DialogTitle>
          <DialogDescription className="pt-2 text-sm leading-relaxed text-foreground/70">
            ${pack.price} {pack.price_unit}. Reserve it here and the front desk will
            set it up for you to pay at your next visit. Nothing is charged now.
          </DialogDescription>
        </DialogHeader>

        {status === "done" ? (
          <div className="mt-2 border border-border bg-secondary p-5">
            <p className="font-display text-lg uppercase tracking-[0.08em]">
              Reserved
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              We will email {form.email} to confirm and take payment at the studio.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-2 grid gap-4">
            <div>
              <label className="field-label" htmlFor={`reserve-name-${pack.name}`}>
                Name
              </label>
              <input
                id={`reserve-name-${pack.name}`}
                className="field"
                value={form.name}
                onChange={set("name")}
                required
                autoComplete="name"
              />
            </div>
            <div>
              <label className="field-label" htmlFor={`reserve-email-${pack.name}`}>
                Email
              </label>
              <input
                id={`reserve-email-${pack.name}`}
                type="email"
                className="field"
                value={form.email}
                onChange={set("email")}
                required
                autoComplete="email"
              />
            </div>
            <div>
              <label className="field-label" htmlFor={`reserve-phone-${pack.name}`}>
                Phone (optional)
              </label>
              <input
                id={`reserve-phone-${pack.name}`}
                type="tel"
                className="field"
                value={form.phone}
                onChange={set("phone")}
                autoComplete="tel"
              />
            </div>
            {status === "error" ? (
              <p role="alert" className="text-sm text-destructive">
                That did not send. Please try again or text the studio.
              </p>
            ) : null}
            <button
              type="submit"
              className="btn btn-solid w-full"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Reserve this pack"}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}