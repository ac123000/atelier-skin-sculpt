import { useEffect, useState } from "react";
import { Instagram, Music2 } from "lucide-react";
import { STUDIO } from "@/lib/site";

export function SiteFooter() {
  const [year, setYear] = useState(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="border-t border-border bg-background">
      <div className="shell py-12 md:py-14">
        <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="eyebrow">Visit</p>
            <a
              href={STUDIO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block text-sm leading-relaxed text-foreground/65 transition-colors hover:text-foreground"
            >
              {STUDIO.street}
              <br />
              {STUDIO.city}, {STUDIO.state} {STUDIO.zip}
            </a>
          </div>

          <div>
            <p className="eyebrow">Hours</p>
            <p className="mt-3 text-sm leading-[1.7] text-foreground/65">
              Mon&ndash;Fri, 6am&ndash;8pm
              <br />
              Sat&ndash;Sun, 8am&ndash;4pm
            </p>
          </div>

          <div>
            <p className="eyebrow">Contact</p>
            <a
              href={STUDIO.smsHref}
              className="mt-3 block text-sm text-rose transition-opacity hover:opacity-80"
            >
              {STUDIO.phoneDisplay}
            </a>
            <a
              href={`mailto:${STUDIO.email}`}
              className="mt-1.5 block text-sm text-foreground/65 transition-colors hover:text-foreground"
            >
              {STUDIO.email}
            </a>
          </div>

          <div>
            <p className="eyebrow">Follow</p>
            <div className="mt-3 flex items-center gap-3">
              <a
                href={STUDIO.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Atelier on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground/70 transition-colors hover:border-foreground/40 hover:text-foreground"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={STUDIO.tiktok}
                target="_blank"
                rel="noreferrer"
                aria-label="Atelier on TikTok"
                className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground/70 transition-colors hover:border-foreground/40 hover:text-foreground"
              >
                <Music2 className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 text-xs leading-relaxed text-foreground/45">
          © {year ?? 2026} Atelier Sculpt + Skin. Facials are cosmetic services, not
          medical treatment.
        </p>
      </div>
    </footer>
  );
}