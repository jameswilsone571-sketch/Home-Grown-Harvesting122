import { IMAGES } from "../data/products";
import { Breadcrumb, ClosingCTA, Container, PageHero, Section } from "../components/sections";
import { Button, Eyebrow, Reveal, SectionTitle } from "../components/ui";

const CHAPTERS = [
  {
    n: "01",
    title: "A Dry Paddock",
    text: "It began with bare ground in East Gippsland — dry, hard and unpromising. But ground is only ever a starting point. The first job was not planting; it was listening to what the land needed.",
  },
  {
    n: "02",
    title: "Building The Soil",
    text: "Compost, mulch, organic matter and time. Season after season we fed the soil rather than stripping it, and slowly the ground began to hold moisture, life and possibility.",
  },
  {
    n: "03",
    title: "The First Harvests",
    text: "The first real pickings were small — and thrilling. Proof that careful growing works. From there, the beds grew, the variety grew and the family grew more involved.",
  },
  {
    n: "04",
    title: "A Garden, Not A Factory",
    text: "We chose no-dig beds, rainwater and no chemicals, knowing it means more hands-on work and smaller harvests. We chose it anyway, because the food tastes better and the ground is healthier for it.",
  },
  {
    n: "05",
    title: "Sharing The Goodness",
    text: "Now the harvest travels: into seasonal boxes, to homes and businesses, and to local markets when the garden produces a little extra. That's the part that never gets old.",
  },
];

export function Story() {
  return (
    <>
      <PageHero
        eyebrow="Our Growing Story"
        title={
          <>
            Rooted In Family. <span className="italic text-sage-light">Grown With Love.</span>
          </>
        }
        intro="How a dry paddock in East Gippsland became a garden that feeds a community — one season, one harvest and one family at a time."
        image={IMAGES.family}
      />

      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Our Story" }]} />

      <Section tone="ivory" className="pb-16 pt-10 lg:pb-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <Eyebrow center>The Long Version</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <p className="mt-7 font-serif text-[clamp(1.35rem,2.6vw,1.9rem)] italic leading-[1.6] text-forest/85">
                "Fresh food should taste like fresh food. It should come from people who care about what they grow."
              </p>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-7 text-[15px] leading-[1.95] text-charcoal/65">
                This is the belief the whole garden is built on. Everything else — the no-dig beds, the rainwater tanks, the
                hands-on harvesting, the small-scale growing — follows from it.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Chapters */}
      <Section tone="cream" className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <ol className="relative space-y-10 border-l border-forest/15 pl-8">
              {CHAPTERS.map((c, i) => (
                <Reveal key={c.n} delay={(i % 3) as 0 | 1 | 2} as="li" className="relative">
                  <span className="absolute -left-[41px] grid h-8 w-8 place-items-center rounded-full border border-forest/20 bg-cream font-serif text-[11px] text-forest">
                    {c.n}
                  </span>
                  <h2 className="font-serif text-[22px] text-forest">{c.title}</h2>
                  <p className="mt-2.5 max-w-xl text-[14px] leading-[1.9] text-charcoal/65">{c.text}</p>
                </Reveal>
              ))}
            </ol>

            <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <div className="overflow-hidden rounded-2xl img-zoom">
                  <img
                    src={IMAGES.aboutHero}
                    alt="Rows of vegetables growing in the East Gippsland garden at sunrise"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={1}>
                <div className="overflow-hidden rounded-2xl img-zoom">
                  <img
                    src={IMAGES.stepPicked}
                    alt="Hands harvesting fresh leafy greens into a basket"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={2}>
                <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-earth">A Note On This Story</p>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-charcoal/60">
                    This narrative is based on the business information supplied — a family-owned garden grown from a dry
                    paddock using sustainable, no-dig practices. Specific dates, names and personal histories have
                    deliberately been left out until the family confirms them.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Values strip */}
      <Section tone="ivory" className="py-20 lg:py-28">
        <Container>
          <SectionTitle
            align="center"
            eyebrow="What We Stand For"
            title={
              <>
                Small Garden. <span className="italic text-sage">Big Care.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Honesty", d: "No claims we can't back up. No chemicals, no shortcuts, no pretending otherwise." },
              { t: "Soil First", d: "Healthy ground grows healthy food. Everything starts beneath the surface." },
              { t: "Seasonality", d: "We grow with the seasons, not against them — and the flavour proves it." },
              { t: "Community", d: "Sharing the harvest locally is the most rewarding part of growing." },
            ].map((v, i) => (
              <Reveal key={v.t} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <div className="border-t border-forest/15 pt-5">
                  <h3 className="font-serif text-lg text-forest">{v.t}</h3>
                  <p className="mt-2 text-[13px] leading-[1.85] text-charcoal/60">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-14 flex flex-wrap justify-center gap-4">
              <Button to="/shop" variant="primary" size="md" arrow>
                Shop The Harvest
              </Button>
              <Button to="/whats-growing" variant="outline" size="md">
                What's Growing Now
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <ClosingCTA
        image={IMAGES.markets}
        eyebrow="Come And Say Hello"
        title="The Garden Is Always Changing. Come See."
        text="Follow along for harvest updates, market days and what's coming out of the beds next."
        primary={{ label: "Shop Seasonal Produce", to: "/shop" }}
        secondary={{ label: "Get In Touch", to: "/contact" }}
      />
    </>
  );
}
