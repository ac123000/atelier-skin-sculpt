import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/images";

export function Hero() {
  return (
    <section
      aria-label="Atelier Skin facial bar and Atelier Sculpt Pilates studio"
      className="relative overflow-hidden border-b border-border"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(72% 96% at 20% 44%, rgba(193,154,154,0.18) 0%, rgba(10,10,10,0) 64%)",
        }}
      />
      <div className="shell relative grid gap-12 py-14 md:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch lg:gap-14">
        <div className="flex flex-col justify-center">
          <p className="eyebrow flex items-center gap-3 text-[0.7rem] tracking-[0.26em] text-foreground/75">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-rose/70" />
            Facials and Pilates, under one roof
          </p>

          <h1 className="display mt-7 text-[clamp(2.1rem,5vw,3.55rem)] leading-[0.94]">
            Palo Alto&rsquo;s most iconic
            <span className="block text-rose">wellness club</span>
          </h1>

          <div className="mt-7 max-w-[44ch] space-y-4 border-l border-border pl-5 text-[0.95rem] leading-[1.8] text-foreground/60">
            <p>
              Welcome to{" "}
              <strong className="font-medium text-foreground">Atelier Sculpt x Skin</strong>.
              Downtown Palo Alto&rsquo;s members&rsquo; only wellness club, now with a facial
              bar.
            </p>
            <p>
              Because Palo Alto doesn&rsquo;t need another Pilates studio, so we built
              something else. The workout is serious, and the community is exclusive and
              fun.
            </p>
          </div>
        </div>

        <div className="relative min-h-[340px] overflow-hidden border border-border lg:min-h-[540px]">
          <Image
            src={IMAGES.skinHero}
            alt="Close-up of glowing skin after a facial at Atelier Skin"
            className="h-full w-full"
          />
          <div className="absolute bottom-0 left-0 max-w-[15rem] border-t border-r border-border bg-background/90 px-5 py-4 backdrop-blur">
            <p className="eyebrow text-rose">Atelier Skin</p>
            <p className="mt-1.5 font-display text-lg uppercase tracking-[0.16em]">
              Facial bar
            </p>
            <p className="mt-1 text-xs text-foreground/60">
              Open now · $49 facials through 12/30
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}