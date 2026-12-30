import { useState } from "react";
import { IMAGES, PRODUCTS } from "../data/products";
import { useCart } from "../lib/cart";
import { Link, useRouter } from "../lib/router";
import { Breadcrumb, Container, Section } from "../components/sections";
import { Button, DemoNotice, Pill, Reveal, SectionTitle } from "../components/ui";
import { ProductCard } from "../components/ProductCard";
import { IconLeaf, IconHands, IconTruck, IconDrop } from "../components/icons";

const DELIVERY_ROWS = [
  { label: "Delivery Area", value: "To be confirmed" },
  { label: "Delivery Days", value: "To be confirmed" },
  { label: "Delivery Fee", value: "To be confirmed" },
  { label: "Order Cut-off", value: "To be confirmed" },
];

export function ProductDetails() {
  const { path } = useRouter();
  const slug = path.replace("/shop/", "");
  const product = PRODUCTS.find((p) => p.slug === slug);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [openDelivery, setOpenDelivery] = useState(true);

  if (!product) {
    return (
      <Section tone="ivory" className="py-32">
        <Container className="text-center">
          <p className="font-serif text-3xl text-forest">We couldn't find that produce.</p>
          <p className="mx-auto mt-4 max-w-md text-[14px] text-charcoal/60">
            It may have sold out for the season. Have a look at what's fresh from the garden right now.
          </p>
          <Button to="/shop" variant="primary" size="md" className="mt-8" arrow>
            Back To Shop
          </Button>
        </Container>
      </Section>
    );
  }

  const gallery = [product.image, IMAGES.gardenDetail, IMAGES.stepPicked];
  const [active, setActive] = useState(0);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shop", to: "/shop" }, { label: product.name }]} />

      <Section tone="ivory" className="pb-20 pt-8 lg:pb-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Gallery */}
            <div>
              <Reveal>
                <div className="relative overflow-hidden rounded-2xl bg-cream">
                  <img
                    src={gallery[active]}
                    alt={`${product.name} — image ${active + 1}`}
                    className="aspect-[4/5] w-full object-cover transition-opacity duration-500"
                  />
                  <div className="absolute left-4 top-4 flex flex-col gap-2">
                    <span className="rounded-full bg-cream/95 px-3.5 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.18em] text-forest backdrop-blur">
                      {product.badge}
                    </span>
                  </div>
                </div>
              </Reveal>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {gallery.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`View image ${i + 1}`}
                    className={`overflow-hidden rounded-lg border transition-all duration-300 ${
                      active === i ? "border-forest opacity-100" : "border-transparent opacity-60 hover:opacity-90"
                    }`}
                  >
                    <img src={src} alt="" className="aspect-square w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="lg:pt-4">
              <Reveal>
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="sage">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                    {product.availability}
                  </Pill>
                  <Pill tone="cream">{product.season}</Pill>
                </div>
              </Reveal>

              <Reveal delay={1}>
                <h1 className="mt-5 font-serif text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] text-forest">{product.name}</h1>
              </Reveal>

              <Reveal delay={1}>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-serif text-2xl text-forest">$XX.XX</span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-earth">Price to be confirmed</span>
                </div>
              </Reveal>

              <Reveal delay={2}>
                <p className="mt-6 text-[14.5px] leading-[1.9] text-charcoal/72">{product.longDescription}</p>
              </Reveal>

              <Reveal delay={2}>
                <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-forest/10 py-6 text-[12.5px]">
                  <div>
                    <dt className="text-[9.5px] uppercase tracking-[0.18em] text-earth">Category</dt>
                    <dd className="mt-1.5 text-charcoal/70">{product.category}</dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] uppercase tracking-[0.18em] text-earth">Season</dt>
                    <dd className="mt-1.5 text-charcoal/70">{product.season}</dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] uppercase tracking-[0.18em] text-earth">Box Size</dt>
                    <dd className="mt-1.5 text-charcoal/70">To be confirmed</dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] uppercase tracking-[0.18em] text-earth">Contents</dt>
                    <dd className="mt-1.5 text-charcoal/70">Changes with the harvest</dd>
                  </div>
                </dl>
              </Reveal>

              <Reveal delay={2}>
                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex w-fit items-center rounded-full border border-forest/15">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="grid h-12 w-12 place-items-center text-lg text-forest/70 transition-colors hover:text-forest"
                    >
                      −
                    </button>
                    <span aria-live="polite" className="w-8 text-center text-[14px] text-forest">
                      {qty}
                    </span>
                    <button
                      onClick={() => setQty((q) => Math.min(20, q + 1))}
                      aria-label="Increase quantity"
                      className="grid h-12 w-12 place-items-center text-lg text-forest/70 transition-colors hover:text-forest"
                    >
                      +
                    </button>
                  </div>
                  <Button onClick={() => add(product.id, qty)} variant="primary" size="lg" className="flex-1" arrow>
                    Add To Cart
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={2}>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-charcoal/45">
                  <span className="flex items-center gap-2">
                    <IconLeaf className="h-4 w-4 text-sage" /> No-dig grown
                  </span>
                  <span className="flex items-center gap-2">
                    <IconDrop className="h-4 w-4 text-sage" /> Rainwater supported
                  </span>
                </div>
              </Reveal>

              {/* Delivery accordion */}
              <Reveal delay={3}>
                <div className="mt-8 rounded-2xl border border-forest/10 bg-cream/60">
                  <button
                    onClick={() => setOpenDelivery((o) => !o)}
                    aria-expanded={openDelivery}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <span className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-forest">
                      <IconTruck className="h-5 w-5 text-sage" />
                      Delivery Information
                    </span>
                    <span className={`text-forest/50 transition-transform duration-300 ${openDelivery ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                  <div className={`accordion-content ${openDelivery ? "open" : ""}`}>
                    <div className="accordion-inner">
                      <div className="px-5 pb-5">
                        <ul className="divide-y divide-forest/10">
                          {DELIVERY_ROWS.map((row) => (
                            <li key={row.label} className="flex items-center justify-between py-2.5 text-[12.5px]">
                              <span className="text-charcoal/55">{row.label}</span>
                              <span className="text-charcoal/70">{row.value}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-3 text-[11.5px] leading-relaxed text-charcoal/50">
                          Delivery details are placeholders. Please{" "}
                          <Link to="/contact" className="text-forest underline decoration-sage/50 underline-offset-2">
                            get in touch
                          </Link>{" "}
                          to confirm delivery to your area.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={3}>
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-forest/10 px-4 py-3 text-[11.5px] text-charcoal/55">
                  <IconHands className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  Hand picked by our family in East Gippsland. Demonstration store — no payment is collected.
                </div>
              </Reveal>
            </div>
          </div>

          <DemoNotice>
            Product photography is demonstration imagery. Contents, weights and pricing will be confirmed by Home Grown
            Harvesting before this store goes live.
          </DemoNotice>
        </Container>
      </Section>

      <Section tone="cream" className="py-16 lg:py-24">
        <Container>
          <SectionTitle eyebrow="You Might Also Like" title={<>More From The Garden.</>} />
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) as 0 | 1 | 2}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
