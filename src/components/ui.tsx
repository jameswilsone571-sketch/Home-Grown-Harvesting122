import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "../lib/router";

/* ---------------------------------- Reveal --------------------------------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp = Tag as "div";
  return (
    <Comp
      ref={ref}
      className={`reveal ${visible ? "visible" : ""} ${delay ? `reveal-delay-${delay}` : ""} ${className}`}
    >
      {children}
    </Comp>
  );
}

/* --------------------------------- Eyebrow -------------------------------- */
export function Eyebrow({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
      <span className={`h-px w-8 ${light ? "bg-cream/50" : "bg-terra"}`} />
      <span
        className={`text-[9.5px] font-medium uppercase tracking-[0.24em] sm:text-[11px] sm:tracking-[0.32em] ${
          light ? "text-cream/80" : "text-earth"
        }`}
      >
        {children}
      </span>
      {center && <span className={`h-px w-8 ${light ? "bg-cream/50" : "bg-terra"}`} />}
    </div>
  );
}

/* --------------------------------- Buttons -------------------------------- */
type BtnProps = {
  children: ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "light" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  arrow?: boolean;
  disabled?: boolean;
};

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-medium uppercase tracking-[0.16em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terra disabled:cursor-not-allowed disabled:opacity-50";

const sizes = {
  sm: "px-5 py-2.5 text-[10px]",
  md: "px-7 py-3.5 text-[11px]",
  lg: "px-9 py-4 text-[11px] sm:text-xs",
};

const variants = {
  primary: "bg-forest text-cream hover:bg-forest-deep hover:shadow-[0_14px_34px_-16px_rgba(36,61,45,0.85)]",
  outline: "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-cream",
  light: "bg-cream text-forest hover:bg-white hover:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.6)]",
  ghost: "border border-cream/35 text-cream hover:bg-cream hover:text-forest",
};

export function Button({
  children,
  to,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  arrow = false,
  disabled = false,
}: BtnProps) {
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <svg
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {content}
    </button>
  );
}

/* ------------------------------ SectionTitle ------------------------------ */
export function SectionTitle({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <Reveal>
          <Eyebrow light={light} center={align === "center"}>
            {eyebrow}
          </Eyebrow>
        </Reveal>
      )}
      <Reveal delay={1}>
        <h2
          className={`mt-5 font-serif text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.01em] ${
            light ? "text-cream" : "text-forest"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={2}>
          <p
            className={`mt-6 text-[15px] leading-[1.85] sm:text-base ${
              light ? "text-cream/75" : "text-charcoal/70"
            } ${align === "center" ? "mx-auto max-w-xl" : "max-w-xl"}`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------------------------------- Leaf ---------------------------------- */
export function LeafMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 4C11 4 5 8 5 14.5c0 2 .6 3.7 1.6 5M20 4c0 9-4.5 13-10 13.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M6.6 19.5C7.5 15.5 11 11.5 15.5 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/* -------------------------------- Ornament -------------------------------- */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-current opacity-30" />
      <LeafMark className="h-4 w-4 opacity-60" />
      <span className="h-px w-12 bg-current opacity-30" />
    </div>
  );
}

/* ---------------------------------- Tag ----------------------------------- */
export function Pill({ children, tone = "sage" }: { children: ReactNode; tone?: "sage" | "terra" | "cream" | "forest" }) {
  const tones = {
    sage: "bg-sage/15 text-forest",
    terra: "bg-terra/15 text-earth",
    cream: "bg-cream/90 text-forest",
    forest: "bg-forest text-cream",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/* ------------------------------- DemoNotice ------------------------------- */
export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <p className="mt-8 flex items-start gap-2.5 rounded-xl border border-earth/20 bg-cream/70 px-4 py-3 text-[12px] leading-relaxed text-earth">
      <svg viewBox="0 0 20 20" fill="none" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.2" />
        <path d="M10 6.2v4.4M10 13.4v.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span>{children}</span>
    </p>
  );
}
