import { Link, useRouterState } from "@tanstack/react-router";
import { MessageSquare } from "lucide-react";
import { STUDIO } from "@/lib/site";

export function StickyCta() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  if (pathname.startsWith("/book") || pathname.startsWith("/admin")) return null;

  const isSculpt =
    pathname.startsWith("/pilates") || pathname.startsWith("/schedule");

  const primary = isSculpt
    ? { to: "/book", label: "Book a class or session" }
    : { to: "/book", label: "Book" };

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur lg:hidden">
      <div className="flex items-center gap-2 px-4 py-3">
        <Link to={primary.to} className="btn btn-solid flex-1">
          {primary.label}
        </Link>
        <a
          href={STUDIO.smsHref}
          aria-label="Text the studio to book"
          className="btn btn-outline btn-sm flex-none px-4"
        >
          <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}