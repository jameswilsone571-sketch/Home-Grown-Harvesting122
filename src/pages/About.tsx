import { IMAGES } from "../data/products";
import { Breadcrumb, ClosingCTA, Container, PageHero, Section } from "../components/sections";
import { Button, Eyebrow, Ornament, Reveal, SectionTitle } from "../components/ui";
import { IconDrop, IconLeaf, IconNoChemical, IconSun, IconHands, IconFamily } from "../components/icons";

const PRINCIPLES = [
  {
    icon: IconLeaf,
    title: "No-Dig Growing",
    text: "We grow in layers of compost and mulch rather than turning the soil. It protects the life underground, holds moisture and builds richer ground season after season.",
  },
  {
    icon: IconDrop,
    title: "Rainwater Supported",
    text: "East Gippsland rain does a lot of the work here. Capturing and using water thoughtfully keeps the garden resilient and reduces what we draw from elsewhere.",
  },
  {
    icon: IconNoChemical,
    title: "No-Chemical Approach",
    text: "We don't reach for chemical sprays. Healthy soil, diversity and observation do the heavy lifting — the way a garden should look after itself.",
  },
  {
    icon: IconSun,
    title: "Seasonal By Nature",
    text: "We grow what the season allows, when it allows it. That means variety through the year instead of the same vegetables forced into every month.",
  },
];

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Home Grown Harvesting"
        title={
          <>
            A Family Garden In <span className="italic text-sage-light">East Gippsland.</span>
          </>
        }
        intro="Family-owned, locally grown and quietly proud of every harvest. This is who we are and how we grow."
        image={IMAGES.aboutHero}
      />

      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "About" }]} />

      {/* Intro */}
      <Section tone="ivory" className="pb-20 pt-10 lg:pb-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <SectionTitle
                eyebrow="Who We Are"
                title={
                  <>
                    Grown By Hand.
                    <br />
                    <span className="italic text-sage">Shared With Care.</span>
                  </>
                }
              />
              <Reveal delay={2}>
                <Ornament className="mt-10 hidden text-sage lg:flex" />
              </Reveal>
            </div>
            <div className="space-y-5 text-[15px] leading-[1.95] text-charcoal/72">
              <Reveal>
                <p className="font-serif text-[19px] italic leading-[1.7] text-forest/85">
                  Home Grown Harvesting is a family-owned produce business based in Bairnsdale, in the heart of East
                  Gippsland, Victoria.
                </p>
              </Reveal>
              <Reveal delay={1}>
                <p>
                  We grow vegetables the way a family garden should be grown: slowly, thoughtfully and with attention to the
                  soil beneath everything. Our produce is hand-picked, packed with care and delivered fresh to homes and
                  businesses across the region.
                </p>
              </Reveal>
              <Reveal delay={2}>
                <p>
                  There is no industrial scale here, and no shortcuts. What there is, is a garden built by hand, a family who
                  works it together and a genuine belief that fresh food should taste like fresh food — because it came from
                  someone who cared about growing it well.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="flex flex-wrap gap-3 pt-3">
                  <Button to="/shop" variant="primary" size="md" arrow>
                    Shop Our Produce
                  </Button>
                  <Button to="/our-story" variant="outline" size="md">
                    Read The Full Story
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Image pair + paddock story */}
      <Section tone="cream" className="py-20 lg:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl img-zoom">
                <img
                  src={IMAGES.gardenDetail}
                  alt="Rich living soil and seedlings in a no-dig garden bed"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="mt-10 overflow-hidden rounded-2xl img-zoom">
                <img
                  src={IMAGES.soilHands}
                  alt="Hands working healthy soil in the garden"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </Reveal>

            <div>
              <SectionTitle
                eyebrow="From Dry Paddock"
                title={
                  <>
                    The Ground We <span className="italic text-sage">Grew From.</span>
                  </>
                }
              />
              <Reveal delay={2}>
                <div className="mt-7 space-y-5 text-[15px] leading-[1.9] text-charcoal/72">
                  <p>
                    It started as a dry paddock — the kind of ground that takes work before it gives anything back. Through
                    seasons of building soil, planting, learning and replanting, that paddock became a garden.
                  </p>
                  <p>
                    The transformation wasn't quick or glamorous. It was compost, mulch, patience and family weekends. It was
                    working out what grows well here, and letting the land teach us the rest.
                  </p>
                  <p>
                    Today the garden produces beautiful seasonal vegetables — and the satisfaction of sharing them with the
                    community around us is the whole point.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Principles */}
      <Section tone="ivory" className="py-20 lg:py-28">
        <Container>
          <SectionTitle
            align="center"
            eyebrow="How We Grow"
            title={
              <>
                Our Growing <span className="italic text-sage">Philosophy.</span>
              </>
            }
            intro="Four principles that shape everything we do in the garden — and everything you taste on the plate."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) as 0 | 1}>
                <div className="group flex h-full gap-5 rounded-2xl border border-forest/10 bg-cream/50 p-7 transition-all duration-500 hover:border-sage/50 hover:bg-cream">
                  <span className="grid h-13 w-13 shrink-0 place-items-center rounded-full border border-sage/40 p-3 text-forest transition-colors duration-500 group-hover:bg-forest group-hover:text-cream">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-forest">{p.title}</h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.85] text-charcoal/65">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Family values band */}
      <Section tone="forest" className="relative overflow-hidden py-20 lg:py-28">
        <div className="grain absolute inset-0" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] img-zoom">
                <img
                  src={IMAGES.brandIntro}
                  alt="Family working together in the vegetable garden"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
            <div>
              <Reveal>
                <Eyebrow light>Family Involvement</Eyebrow>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-serif text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.08] text-cream">
                  Everyone Has A Job,
                  <br />
                  <span className="italic text-sage-light">And Everyone Has A Stake.</span>
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 max-w-lg text-[14.5px] leading-[1.9] text-cream/70">
                  Growing food as a family means the work is shared and so is the pride. Some days that's planting, some days
                  it's packing boxes, and some days it's simply watching the weather and waiting. Every part of it belongs to
                  all of us.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-9 grid gap-5 sm:grid-cols-2">
                  {[
                    { icon: IconFamily, title: "Family Owned", text: "Run by the family, not a corporation." },
                    { icon: IconHands, title: "Hand Picked", text: "Harvested by hand, packed with care." },
                  ].map((item) => (
                    <div key={item.title} className="rounded-2xl border border-cream/15 p-5">
                      <item.icon className="h-6 w-6 text-sage-light" />
                      <p className="mt-4 font-serif text-[16px] text-cream">{item.title}</p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-cream/55">{item.text}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCTA
        image={IMAGES.ctaBox}
        eyebrow="Come Along With Us"
        title="Taste The Difference A Garden Makes."
        text="Explore our seasonal boxes, or get in touch to ask about produce, delivery and market days."
        primary={{ label: "Shop Seasonal Boxes", to: "/shop" }}
        secondary={{ label: "Contact Us", to: "/contact" }}
      />
    </>
  );
}
