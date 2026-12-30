import { useEffect, useState } from "react";
import { Link, useRouter } from "../lib/router";
import { useCart } from "../lib/cart";
import { Logo } from "./Logo";
import { CONTACT } from "../data/products";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Shop", to: "/shop" },
  { label: "What's Growing", to: "/whats-growing" },
  { label: "Our Story", to: "/our-story" },
  { label: "Blog", to: "/blog" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const { path } = useRouter();
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = path === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const active = (to: string) => (to === "/" ? path === "/" : path.startsWith(to));

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div
        className={`hidden bg-forest text-cream transition-all duration-500 lg:block ${
          scrolled ? "max-h-0 overflow-hidden opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-10 py-2.5 text-[10.5px] uppercase tracking-[0.24em] text-cream/75">
          <span>Just. Tastes. Better.</span>
          <div className="flex items-center gap-8">
            <span className="hidden xl:inline">Bairnsdale · East Gippsland · Victoria</span>
            <a href={CONTACT.phoneHref} className="link-underline transition-colors hover:text-cream">
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`transition-all duration-500 ${
          transparent
            ? "border-b border-cream/10 bg-transparent"
            : "border-b border-forest/10 bg-ivory/95 shadow-[0_10px_40px_-30px_rgba(36,61,45,0.6)] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-10">
          <Link to="/" ariaLabel="Home Grown Harvesting — home">
            <Logo light={transparent} />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`link-underline text-[10.5px] font-medium uppercase tracking-[0.2em] transition-colors ${
                  transparent
                    ? "text-cream/85 hover:text-cream"
                    : active(item.to)
                      ? "active text-forest"
                      : "text-charcoal/70 hover:text-forest"
                } ${active(item.to) && transparent ? "active text-cream" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={openCart}
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
              className={`relative grid h-10 w-10 place-items-center rounded-full border transition-all duration-300 ${
                transparent
                  ? "border-cream/30 text-cream hover:bg-cream hover:text-forest"
                  : "border-forest/15 text-forest hover:border-forest hover:bg-forest hover:text-cream"
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
                <path
                  d="M4 7h16l-1.4 12.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 7ZM9 7a3 3 0 0 1 6 0"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-terra px-1 text-[10px] font-semibold text-white">
                  {count}
                </span>
              )}
            </button>

            <Link
              to="/shop"
              className={`hidden rounded-full px-6 py-3 text-[10px] font-medium uppercase tracking-[0.2em] transition-all duration-300 sm:inline-flex ${
                transparent
                  ? "bg-cream text-forest hover:bg-white"
                  : "bg-forest text-cream hover:bg-forest-deep hover:shadow-[0_14px_30px_-14px_rgba(36,61,45,0.8)]"
              }`}
            >
              Shop Now
            </Link>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={`grid h-10 w-10 place-items-center rounded-full border transition-all duration-300 xl:hidden ${
                transparent ? "border-cream/30 text-cream" : "border-forest/15 text-forest"
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[70] transition-all duration-500 xl:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="absolute inset-0 bg-forest-deep/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <div
          className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream px-8 pb-10 pt-7 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <Logo compact />
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-forest/15 text-forest"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="mt-10 flex flex-1 flex-col gap-1 overflow-y-auto" aria-label="Mobile navigation">
            {NAV.map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`group flex items-center justify-between border-b border-forest/10 py-3.5 font-serif text-2xl text-forest transition-all duration-500 ${
                  menuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                }`}
                style={{ transitionDelay: `${80 + i * 45}ms` }}
              >
                {item.label}
                <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 opacity-30 transition-transform group-hover:translate-x-1">
                  <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ))}
          </nav>

          <div className="mt-8 space-y-3">
            <Link
              to="/shop"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-forest px-6 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-cream"
            >
              Shop Seasonal Boxes
            </Link>
            <a
              href={CONTACT.phoneHref}
              className="flex w-full items-center justify-center rounded-full border border-forest/20 px-6 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-forest"
            >
              Call {CONTACT.phone}
            </a>
            <p className="pt-2 text-center font-serif text-sm italic text-earth">Just. Tastes. Better.</p>
          </div>
        </div>
      </div>
    </>
  );
}
