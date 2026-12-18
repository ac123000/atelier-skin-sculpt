import { useEffect } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/_site/membership")({
  head: () => ({
    meta: [{ title: "Membership | Atelier Sculpt" }],
  }),
  component: MembershipRedirect,
});

function MembershipRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate({ to: "/pricing", hash: "sculpt", replace: true });
  }, [navigate]);

  return (
    <section className="shell py-24 text-center">
      <p className="eyebrow">Atelier Sculpt</p>
      <h1 className="display mt-3 text-3xl">Membership has moved</h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-foreground/65">
        Memberships and class packs now live on the reservation page, in the
        Sculpt section.
      </p>
      <Link to="/pricing" hash="sculpt" className="btn btn-solid mt-7">
        Go to Sculpt reservation
      </Link>
    </section>
  );
}