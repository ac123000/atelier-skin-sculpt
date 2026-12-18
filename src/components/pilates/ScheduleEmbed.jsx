import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarDays, MessageSquare } from "lucide-react";
import { STUDIO } from "@/lib/site";

export function ScheduleEmbed({ embedUrl }) {
  const [loaded, setLoaded] = useState(false);

  if (embedUrl && loaded) {
    return (
      <iframe
        src={embedUrl}
        title="Atelier Sculpt class schedule"
        className="h-[760px] w-full border border-border bg-card"
        loading="lazy"
      />
    );
  }

  return (
    <div className="border border-border bg-card p-8 text-center md:p-12">
      <CalendarDays className="mx-auto h-6 w-6 text-gold" strokeWidth={1.5} />
      <p className="mt-4 font-display text-2xl uppercase tracking-[0.08em]">
        Group classes only
      </p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-[1.75] text-foreground/65">
        {embedUrl
          ? "Our live calendar opens here. It loads only when you ask, so the page stays quick."
          : "Our live class calendar is being moved onto this page. Until it is live, text the studio and the front desk will send this week's times and hold your spot."}
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        {embedUrl ? (
          <button type="button" onClick={() => setLoaded(true)} className="btn btn-solid">
            Load the live calendar
          </button>
        ) : (
          <a href={STUDIO.smsHref} className="btn btn-solid">
            <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
            Text {STUDIO.phoneDisplay}
          </a>
        )}
        <Link to="/book/mat" className="text-link">
          Book a mat class
        </Link>
      </div>
    </div>
  );
}