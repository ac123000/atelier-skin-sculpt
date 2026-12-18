import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { PageHero } from "@/components/site/PageHero";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { PayNow } from "@/components/checkout/PayNow";
import { useClassSessions, useServices, useSettings } from "@/hooks/useCatalog";
import { track } from "@/lib/tracking";

export const Route = createFileRoute("/_site/checkout")({
  validateSearch: (search) => ({
    service: typeof search.service === "string" ? search.service : undefined,
    house: search.house === "sculpt" ? "sculpt" : "skin",
    addons: typeof search.addons === "string" ? search.addons : undefined,
    session: typeof search.session === "string" ? search.session : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Checkout | Atelier Skin & Sculpt" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { service: serviceName, house, addons: addonParam, session: sessionId } =
    Route.useSearch();
  const services = useServices();
  const sessions = useClassSessions();
  const settings = useSettings();
  const service = services.find((item) => item.name === serviceName);
  const slot = sessions.find((session) => session.id === sessionId) || null;
  const addons = (addonParam || "")
    .split(",")
    .filter(Boolean)
    .map((name) => services.find((item) => item.name === name))
    .filter(Boolean);

  useEffect(() => {
    if (service) track("checkout_view", { house, service: service.name });
  }, [house, service?.name]);

  if (!service) {
    return (
      <>
        <PageHero
          house="Atelier Skin & Sculpt"
          tone="skin"
          title="Checkout"
          lede="Choose your treatment first, then come back here to pay."
          compact
        />
        <section className="shell py-12">
          <Link
            to={house === "sculpt" ? "/book/private" : "/book/facial"}
            className="btn btn-solid"
          >
            Choose a treatment
          </Link>
        </section>
      </>
    );
  }

  const handoffUrl =
    service.category === "mat"
      ? settings.booking_mat_url
      : service.category === "private"
        ? settings.booking_private_url
        : settings.booking_facial_url;

  return (
    <>
      <PageHero
        house={house === "sculpt" ? "Atelier Sculpt" : "Atelier Skin"}
        tone={house === "sculpt" ? "sculpt" : "skin"}
        title="Checkout"
        lede="One step left. Paying online holds your appointment."
        compact
      />

      <section className="shell py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow">Your booking</p>
            <div className="mt-3">
              <OrderSummary service={service} house={house} addons={addons} slot={slot} />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-foreground/50">
              24 hours notice to cancel or reschedule. Cancellations inside 24
              hours are charged in full.
            </p>
          </div>

          <div>
            <p className="eyebrow">Payment</p>
            <h2 className="display mt-2 text-3xl">Pay online</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/65">
              Pay for {service.name}
              {addons.length ? " and your add-ons" : ""} now to hold your
              appointment.
            </p>
            <div className="mt-6">
              <PayNow
                service={service}
                house={house}
                addons={addons}
                slot={slot}
                handoffUrl={handoffUrl}
              />
            </div>
            <Link
              to={house === "sculpt" ? "/book/private" : "/book/facial"}
              className="text-link mt-8"
            >
              Change treatment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}