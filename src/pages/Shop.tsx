import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { Breadcrumb, Container, PageHero, Section } from "../components/sections";
import { Button, DemoNotice, Pill, Reveal, SectionTitle } from "../components/ui";
import { useCart } from "../lib/cart";

type Sort = "featured" | "az" | "season";

export function Shop() {
  const [category, setCategory] = useState("All Produce");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const { count, openCart } = useCart();

  const products = useMemo(() => {
    let list = PRODUCTS.filter((p) => (category === "All Produce" ? true : p.category === category));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.season.toLowerCase().includes(q),
      );
    }
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "season") list = [...list].sort((a, b) => a.season.localeCompare(b.season));
    return list;
  }, [category, query, sort]);

  return (
    <>
      <PageHero
        eyebrow="Shop Seasonal Produce"
        title={
          <>
            Fresh From The Patch, <span className="italic text-sage-light">Picked For You.</span>
          </>
        }
        intro="Seasonal boxes and hand-picked produce from our East Gippsland garden. Choose what suits your table — we'll do the rest."
        image="/img/hero.jpg"
      />

      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shop" }]} />

      <Section tone="ivory" className="pb-20 pt-10 lg:pb-28">
        <Container>
          {/* Toolbar */}
          <div className="flex flex-col gap-6 border-b border-forest/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full border px-5 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                    category === c
                      ? "border-forest bg-forest text-cream"
                      : "border-forest/15 text-charcoal/60 hover:border-forest/40 hover:text-forest"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="relative">
                <span className="sr-only">Search produce</span>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/35"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="m13.5 13.5 3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search produce…"
                  className="w-full rounded-full border border-forest/15 bg-ivory py-3 pl-11 pr-4 text-[13px] text-forest outline-none transition-colors placeholder:text-charcoal/35 focus:border-sage sm:w-56"
                />
              </label>

              <label className="relative">
                <span className="sr-only">Sort produce</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="w-full appearance-none rounded-full border border-forest/15 bg-ivory py-3 pl-5 pr-10 text-[11px] uppercase tracking-[0.14em] text-charcoal/70 outline-none transition-colors focus:border-sage sm:w-auto"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="az">Sort: A – Z</option>
                  <option value="season">Sort: Season</option>
                </select>
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  className="pointer-events-none absolute right-4 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-charcoal/40"
                  aria-hidden="true"
                >
                  <path d="m2 4.5 4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </label>

              <button
                onClick={openCart}
                className="relative inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-[10.5px] font-medium uppercase tracking-[0.18em] text-cream transition-colors hover:bg-forest-deep"
              >
                Cart
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-cream/20 px-1 text-[10px]">{count}</span>
              </button>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <p className="text-[11.5px] uppercase tracking-[0.16em] text-charcoal/45">
              {products.length} item{products.length === 1 ? "" : "s"}
              {category !== "All Produce" && ` · ${category}`}
              {query && ` · “${query}”`}
            </p>
            <Pill tone="sage">Seasonal availability</Pill>
          </div>

          {products.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-serif text-2xl text-forest">Nothing matches that search just yet.</p>
              <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-charcoal/60">
                Try another vegetable name or browse everything our garden is offering this season.
              </p>
              <Button
                onClick={() => {
                  setQuery("");
                  setCategory("All Produce");
                }}
                variant="outline"
                size="md"
                className="mt-7"
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) as 0 | 1 | 2 | 3}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}

          <DemoNotice>
            This is a demonstration store. Prices, box sizes and contents are placeholders and no real orders or payments are
            processed. Seasonal availability is illustrative and updated by the business as the garden changes.
          </DemoNotice>
        </Container>
      </Section>

      <Section tone="cream" className="py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <SectionTitle
              eyebrow="Not Sure Where To Start?"
              title={
                <>
                  Start With The <span className="italic text-sage">Seasonal Box.</span>
                </>
              }
              intro="It's the simplest way to eat with the garden. We pack what's at its best that week — you cook something wonderful with it."
            />
            <Reveal delay={2} className="flex flex-wrap gap-4 lg:justify-end">
              <Button to="/shop/seasonal-vegetable-box" variant="primary" size="lg" arrow>
                View The Seasonal Box
              </Button>
              <Button to="/faq" variant="outline" size="lg">
                Read The FAQ
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
