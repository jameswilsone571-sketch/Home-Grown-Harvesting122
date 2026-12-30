import { Link } from "../lib/router";
import { CONTACT } from "../data/products";
import { Logo } from "./Logo";
import { Ornament } from "./ui";

const shopLinks = [
  { label: "All Produce", to: "/shop" },
  { label: "Seasonal Boxes", to: "/shop" },
  { label: "What's Growing", to: "/whats-growing" },
  { label: "Market Days", to: "/#markets" },
];

const exploreLinks = [
  { label: "About Us", to: "/about" },
  { label: "Our Story", to: "/our-story" },
  { label: "From The Garden", to: "/blog" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1400px] px-6 pb-10 pt-20 sm:px-8 lg:px-10 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 font-serif text-lg italic text-cream/80">Just. Tastes. Better.</p>
            <p className="mt-5 max-w-xs text-[13.5px] leading-[1.9] text-cream/60">
              Family-grown seasonal produce, hand-picked in East Gippsland and delivered fresh. Grown naturally, with care,
              for people who care about what they eat.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 text-cream/80 transition-all hover:border-cream hover:bg-cream hover:text-forest"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="17" cy="7" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 text-cream/80 transition-all hover:border-cream hover:bg-cream hover:text-forest"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M14.5 8.5h2.2V5.6h-2.4c-2.3 0-3.6 1.4-3.6 3.7v1.6H8.5V14h2.2v6.4h2.9V14h2.2l.4-3.1h-2.6V9.4c0-.6.3-.9.9-.9Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.3em] text-cream/45">Shop</h3>
            <ul className="mt-6 space-y-3.5">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="link-underline text-[13.5px] text-cream/70 transition-colors hover:text-cream">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.3em] text-cream/45">Explore</h3>
            <ul className="mt-6 space-y-3.5">
              {exploreLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="link-underline text-[13.5px] text-cream/70 transition-colors hover:text-cream">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.3em] text-cream/45">Get In Touch</h3>
            <ul className="mt-6 space-y-4 text-[13.5px] text-cream/70">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="link-underline block break-words hover:text-cream">
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="link-underline hover:text-cream">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="leading-relaxed">
                Bairnsdale
                <br />
                East Gippsland, Victoria
                <br />
                Australia
              </li>
              <li className="pt-2 text-[11px] uppercase tracking-[0.18em] text-cream/40">
                Street address to be confirmed
              </li>
            </ul>
          </div>
        </div>

        <Ornament className="mt-16 text-cream" />

        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-cream/10 pt-7 text-[11.5px] text-cream/45 md:flex-row">
          <p>© {new Date().getFullYear()} Home Grown Harvesting. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="link-underline hover:text-cream">
              Privacy Policy
            </Link>
            <Link to="/terms" className="link-underline hover:text-cream">
              Terms &amp; Conditions
            </Link>
            <span className="hidden md:inline">Demonstration website</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
