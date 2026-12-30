import { useState } from "react";
import { GROWING, IMAGES } from "../data/products";
import { Breadcrumb, ClosingCTA, Container, PageHero, Section } from "../components/sections";
import { Button, DemoNotice, Pill, Reveal, SectionTitle } from "../components/ui";
import { IconLeaf } from "../components/icons";

const FILTERS = ["All", "Harvesting Now", "Growing Well", "Coming Soon"] as const;

const UPDATES = [
  {
    date: "Update 01",
    title: "Leafy greens are loving this weather",
    text: "The brassica and salad beds are looking strong. Expect generous greens in the next few boxes while conditions hold.",
    tag: "Harvesting Now",
  },
  {
    date: "Update 02",
    title: "Root crops still building flavour",
    text: "Roots are in the ground and developing slowly — exactly as they should. We'll pull them when they're ready, not before.",
    tag: "Growing Well",
  },
  {
    date: "Update 03",
    title: "Summer fruiting vegetables on the way",
    text: "Seedlings are in and the beds are prepped. Tomatoes and fruiting vegetables will appear once the season turns.",
    tag: "Coming Soon",
  },
];

export function Growing() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const items = GROWING.filter((g) => (filter === "All" ? true : g.status === filter));

  return (
    <>
      <PageHero
        eyebrow="What's Currently Growing"
        title={
          <>
            In The Ground <span className="italic text-sage-light">Right Now.</span>
          </>
        }
        intro="A living snapshot of the garden. What's ready, what's coming on and what we're picking this week — updated as the seasons shift."
        image={IMAGES.stepGrown}
        compact
      />

      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "What's Growing" }]} />

      <Section tone="ivory" className="pb-16 pt-10 lg:pb-24">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionTitle
              eyebrow="Seasonal Snapshot"
              title={
                <>
                  Grown With The <span className="italic text-sage">Seasons.</span>
                </>
              }
              intro="Every season brings something different to our garden. Filter by what's happening in the beds today."
            />
            <Reveal delay={2} className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                    filter === f
                      ? "border-forest bg-forest text-cream"
                      : "border-forest/15 text-charcoal/60 hover:border-forest/40 hover:text-forest"
                  }`}
                >
                  {f}
                </button>
              ))}
            </Reveal>
          </div>

          <div className="mt-12 space-y-5">
            {items.map((item, i) => (
              <Reveal key={item.name} delay={(i % 3) as 0 | 1 | 2}>
                <article className="group grid overflow-hidden rounded-2xl border border-forest/10 bg-cream/40 transition-all duration-500 hover:border-sage/50 hover:bg-cream md:grid-cols-[0.42fr_0.58fr]">
                  <div className="relative aspect-[16/10] overflow-hidden img-zoom md:aspect-auto">
                    <img src={item.image} alt={item.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center p-7 lg:p-10">
                    <div className="flex flex-wrap items-center gap-2">
                      <Pill tone={item.status === "Harvesting Now" ? "sage" : item.status === "Growing Well" ? "cream" : "terra"}>
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            item.status === "Harvesting Now"
                              ? "bg-sage"
                              : item.status === "Growing Well"
                                ? "bg-earth"
                                : "bg-terra"
                          }`}
                        />
                        {item.status}
                      </Pill>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/40">{item.season}</span>
                    </div>
                    <h2 className="mt-4 font-serif text-[26px] leading-tight text-forest">{item.name}</h2>
                    <p className="mt-3 max-w-md text-[13.5px] leading-[1.9] text-charcoal/65">{item.description}</p>
                    <div className="mt-6 flex items-center gap-4">
                      <Button to="/shop" variant="outline" size="sm" arrow>
                        See Produce
                      </Button>
                      <span className="text-[10.5px] uppercase tracking-[0.16em] text-charcoal/35">
                        Availability may change with the weather
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <DemoNotice>
            This page is designed for the business owner to update each season. Availability labels are demonstration content
            and do not represent confirmed stock. Growing information should be confirmed by Home Grown Harvesting before
            publishing.
          </DemoNotice>
        </Container>
      </Section>

      {/* Harvest updates */}
      <Section tone="cream" className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionTitle
                eyebrow="Harvest Updates"
                title={
                  <>
                    Notes From <span className="italic text-sage">The Beds.</span>
                  </>
                }
                intro="Short updates from the garden — what we're seeing, what we're picking and what's coming next."
              />
              <Reveal delay={2}>
                <div className="mt-8 rounded-2xl border border-forest/10 bg-ivory p-6">
                  <IconLeaf className="h-7 w-7 text-sage" />
                  <p className="mt-4 font-serif text-[17px] text-forest">Grown without chemicals</p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-charcoal/60">
                    No-dig beds, rainwater support and no chemical sprays — the foundation of every harvest.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="space-y-4">
              {UPDATES.map((u, i) => (
                <Reveal key={u.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="rounded-2xl border border-forest/10 bg-ivory p-7 transition-all duration-500 hover:border-sage/50 hover:shadow-[0_24px_50px_-40px_rgba(36,61,45,0.6)]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-earth">{u.date}</span>
                      <Pill tone="sage">{u.tag}</Pill>
                    </div>
                    <h3 className="mt-4 font-serif text-xl text-forest">{u.title}</h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.9] text-charcoal/65">{u.text}</p>
                  </article>
                </Reveal>
              ))}
              <Reveal>
                <p className="pt-2 text-[11.5px] uppercase tracking-[0.16em] text-charcoal/40">
                  Sample updates — to be written by the grower
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCTA
        image={IMAGES.stepDelivered}
        eyebrow="Fresh This Week"
        title="Bring The Season's Best Home."
        text="Our seasonal boxes change with the garden — order one and see what's growing right now."
        primary={{ label: "Shop Seasonal Boxes", to: "/shop" }}
        secondary={{ label: "Ask Us Anything", to: "/faq" }}
      />
    </>
  );
}
