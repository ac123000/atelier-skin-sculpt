import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { CardForm } from "./CardForm";
import { track } from "@/lib/tracking";
import { slotLabel } from "@/lib/slots";

export function PayNow({ service, house, addons = [], handoffUrl, slot }) {
  const [state, setState] = useState("form");
  const [last4, setLast4] = useState("");

  const total =
    (service.price || 0) + addons.reduce((sum, addon) => sum + (addon.price || 0), 0);
  const addonLabel = addons.length
    ? ` plus ${addons.map((addon) => addon.name).join(" and ")}`
    : "";

  const handlePay = ({ last4 }) => {
    setLast4(last4);
    setState("processing");
    setTimeout(() => {
      setState("done");
      track("checkout_test_completed", {
        house,
        service: service.name,
        method: "card",
        meta: `card ending ${last4}`,
      });
    }, 1600);
  };

  if (state === "processing") {
    return (
      <div className="flex items-center gap-3 border border-border bg-card p-6">
        <Loader2 className="h-4 w-4 animate-spin text-gold" strokeWidth={1.5} />
        <p className="text-sm text-foreground/70">Processing your payment…</p>
      </div>
    );
  }

  if (state === "done") {
    return (
      <div className="border border-border bg-card p-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold">
          <Check className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <h3 className="display mt-4 text-2xl">Payment confirmed</h3>
        <p className="mt-3 text-sm leading-[1.75] text-foreground/80">
          We have your card ending {last4} and ${total} for {service.name}
          {addonLabel}. {slot ? `${slotLabel(slot)} is ` : "Your appointment is "}
          held and a receipt is on its way.
        </p>
        <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-foreground/40">
          Test checkout: no card was charged
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          {handoffUrl && !slot ? (
            <a
              href={handoffUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-solid"
            >
              Pick your time
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          ) : null}
          <Link
            to={house === "sculpt" ? "/book/private" : "/book/facial"}
            className="text-link"
          >
            Book another treatment
          </Link>
        </div>
      </div>
    );
  }

  return <CardForm amount={total} onPay={handlePay} />;
}