import type { ReactNode } from "react";
import { Link } from "../lib/router";
import { Button, Eyebrow, Reveal } from "./ui";

/* -------------------------------- PageHero -------------------------------- */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  compact = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  image: string;
  compact?: boolean;
}) {
  return (
    <section className={`relative isolate overflow-hidden ${compact ? "min-h-[46vh]" : "min-h-[62vh]"} flex items-end`}>
      <img src={image} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-forest-deep/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/95 via-forest-deep/45 to-forest-deep/25" />
      <div className="grain absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-[1400px] px-6 pb-16 pt-32 sm:px-8 lg:px-10 lg:pb-20 lg:pt-40">
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow light>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-6 font-serif text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.02] tracking-[-0.015em] text-cream">
              {title}
            </h1>
          </Reveal>
          {intro && (
            <Reveal delay={2}>
              <p className="mt-6 max-w-xl text-[15px] leading-[1.85] text-cream/75 sm:text-base">{intro}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Breadcrumb ------------------------------- */
export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mx-auto max-w-[1400px] px-6 pt-8 text-[10.5px] uppercase tracking-[0.2em] text-charcoal/45 sm:px-8 lg:px-10"
    >
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex items-center gap-2">
            {item.to ? (
              <Link to={item.to} className="transition-colors hover:text-forest">
                {item.label}
              </Link>
            ) : (
              <span className="text-forest">{item.label}</span>
            )}
            {i < items.length - 1 && <span className="text-charcoal/25">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ------------------------------ ClosingCTA ------------------------------- */
export function ClosingCTA({
  image,
  eyebrow = "A Little Freshness, Delivered",
  title = "Bring A Little Freshness Home.",
  text = "Discover the goodness of locally grown, seasonal produce and enjoy the taste of food grown with care.",
  primary = { label: "Shop Seasonal Produce", to: "/shop" },
  secondary = { label: "Get In Touch", to: "/contact" },
}: {
  image: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <img src={image} alt="Freshly packed seasonal produce box" className="absolute inset-0 -z-10 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 -z-10 bg-forest-deep/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-deep/40 via-transparent to-forest-deep/50" />
      <div className="grain absolute inset-0 -z-10" />
      <div className="mx-auto max-w-[1400px] px-6 py-24 text-center sm:px-8 lg:px-10 lg:py-32">
        <Reveal>
          <Eyebrow light center>
            {eyebrow}
          </Eyebrow>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] text-cream">{title}</h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.85] text-cream/75">{text}</p>
        </Reveal>
        <Reveal delay={3}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button to={primary.to} variant="light" size="lg" arrow className="w-full sm:w-auto">
              {primary.label}
            </Button>
            <Button to={secondary.to} variant="ghost" size="lg" className="w-full sm:w-auto">
              {secondary.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- Marquee -------------------------------- */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-forest/10 bg-cream py-5">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-serif text-[15px] italic text-forest/70">{item}</span>
            <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3 text-sage" aria-hidden="true">
              <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="1.2" transform="rotate(45 12 12)" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------- SectionWrap ------------------------------ */
export function Section({
  children,
  className = "",
  id,
  tone = "ivory",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "ivory" | "cream" | "forest" | "sage";
}) {
  const tones = {
    ivory: "bg-ivory",
    cream: "bg-cream",
    forest: "bg-forest text-cream",
    sage: "bg-sage/12",
  };
  return (
    <section id={id} className={`${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}
