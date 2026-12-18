import { Outlet, createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { StickyCta } from "@/components/site/StickyCta";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="bg-rose/90 px-4 py-2 text-center text-xs leading-relaxed text-white">
        Design preview only, not the official Atelier website. To book or pay, visit{" "}
        <a href="https://ateliersculpt.com" className="underline">ateliersculpt.com</a> or call 650-445-0881.
      </div>
      <SiteHeader />
      <main className="flex-1 pb-24 lg:pb-0">
        <Outlet />
      </main>
      <SiteFooter />
      <StickyCta />
    </div>
  );
}