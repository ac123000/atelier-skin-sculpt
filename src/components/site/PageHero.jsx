import { Image } from "@/components/ui/image";
import { HouseLabel } from "./SectionHeading";

export function PageHero({
  house,
  tone,
  title,
  lede,
  image,
  imageAlt,
  children,
  compact = false,
  tight = false,
  divided = true,
}) {
  return (
    <section className={divided ? "border-b border-border" : ""}>
      <div
        className={`shell grid gap-10 ${
          tight ? "py-8 md:py-10" : compact ? "py-12 md:py-14" : "py-14 md:py-20"
        } ${image ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14" : ""}`}
      >
        <div>
          {house ? <HouseLabel house={house} tone={tone} /> : null}
          <h1 className={`display ${house ? "mt-4" : ""} text-[clamp(2.1rem,5.6vw,4rem)]`}>
            {title}
          </h1>
          {lede ? (
            <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-[1.75] text-foreground/70">
              {lede}
            </p>
          ) : null}
          {children}
        </div>
        {image ? (
          <div className="relative aspect-[4/3] overflow-hidden border border-border">
            <Image src={image} alt={imageAlt || ""} className="h-full w-full" />
          </div>
        ) : null}
      </div>
    </section>
  );
}