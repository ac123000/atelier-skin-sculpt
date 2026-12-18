import { useState } from "react";
import { CreditCard, Lock } from "lucide-react";

const digits = (value) => value.replace(/\D/g, "");

const formatCard = (value) =>
  digits(value)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

const formatExpiry = (value) => {
  const clean = digits(value).slice(0, 4);
  return clean.length > 2 ? `${clean.slice(0, 2)} / ${clean.slice(2)}` : clean;
};

export function CardForm({ amount, onPay }) {
  const [name, setName] = useState("Demo Customer");
  const [card, setCard] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("12 / 30");
  const [cvc, setCvc] = useState("123");
  const [zip, setZip] = useState("94301");
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const number = digits(card);

    if (!name.trim()) return setError("Enter the name on the card.");
    if (number.length < 15) return setError("Enter a valid card number.");
    if (digits(expiry).length !== 4) return setError("Enter the expiry as MM / YY.");
    if (digits(cvc).length < 3) return setError("Enter the 3 or 4 digit security code.");
    if (digits(zip).length < 5) return setError("Enter the billing ZIP code.");

    setError("");
    onPay({ last4: number.slice(-4) });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div>
        <label htmlFor="card-name" className="field-label">
          Name on card
        </label>
        <input
          id="card-name"
          className="field"
          value={name}
          autoComplete="off"
          placeholder="Alex Morgan"
          readOnly
          disabled
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="card-number" className="field-label">
          Card number
        </label>
        <div className="relative">
          <input
            id="card-number"
            className="field pr-12"
            value={card}
            inputMode="numeric"
            autoComplete="off"
            placeholder="4242 4242 4242 4242"
            readOnly
            disabled
          onChange={(event) => setCard(formatCard(event.target.value))}
          />
          <CreditCard
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/35"
            strokeWidth={1.5}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="card-expiry" className="field-label">
            Expiry
          </label>
          <input
            id="card-expiry"
            className="field"
            value={expiry}
            inputMode="numeric"
            autoComplete="off"
            placeholder="MM / YY"
            readOnly
            disabled
          onChange={(event) => setExpiry(formatExpiry(event.target.value))}
          />
        </div>
        <div>
          <label htmlFor="card-cvc" className="field-label">
            Security code
          </label>
          <input
            id="card-cvc"
            className="field"
            value={cvc}
            inputMode="numeric"
            autoComplete="off"
            placeholder="123"
            readOnly
            disabled
          onChange={(event) => setCvc(digits(event.target.value).slice(0, 4))}
          />
        </div>
      </div>

      <div>
        <label htmlFor="card-zip" className="field-label">
          Billing ZIP
        </label>
        <input
          id="card-zip"
          className="field"
          value={zip}
          inputMode="numeric"
          autoComplete="off"
          placeholder="94301"
          readOnly
          disabled
          onChange={(event) => setZip(digits(event.target.value).slice(0, 5))}
        />
      </div>

      {error ? <p className="text-xs text-rose">{error}</p> : null}

      <button type="submit" className="btn btn-solid w-full">
        Preview payment (demo) · ${amount}
      </button>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-foreground/45">
        <Lock className="mt-0.5 h-3.5 w-3.5 flex-none" strokeWidth={1.5} />
        Design preview only. This page cannot take real payments, and no card is charged.
      </p>
    </form>
  );
}