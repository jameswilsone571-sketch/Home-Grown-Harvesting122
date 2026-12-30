import { Link } from "../lib/router";
import { GALLERY, GROWING, IMAGES, PRODUCTS, CONTACT } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { Button, Eyebrow, Pill, Reveal, SectionTitle, Ornament } from "../components/ui";
import { ClosingCTA, Container, Marquee, Section } from "../components/sections";
import { IconFamily, IconHands, IconLeaf, IconTruck, IconQuote, IconInstagram, IconArrow } from "../components/icons";

const FEATURES = [
  {
    icon: IconFamily,
    title: "Family Grown",
    text: "Every harvest is grown with care, passion and a genuine family connection.",
  },
  {
    icon: IconHands,
    title: "Fresh & Hand Picked",
    text: "Produce is harvested with care, bringing fresh seasonal goodness closer to your table.",
  },
  {
    icon: IconLeaf,
    title: "Sustainable Growing",
    text: "We believe in looking after the soil and working with nature through sustainable no-dig growing practices.",
  },
  {
    icon: IconTruck,
    title: "Straight To Your Door",
    text: "Enjoy the convenience of having fresh produce delivered directly to your home or business.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Grown With Care",
    text: "Vegetables grow slowly in living, no-dig soil — nourished by rainwater, looked after by hand and never rushed.",
    image: IMAGES.stepGrown,
  },
  {
    n: "02",
    title: "Picked Fresh",
    text: "We pick in the cool of the morning and pack the same day, so what reaches you is as fresh as it left the bed.",
    image: IMAGES.stepPicked,
  },
  {
    n: "03",
    title: "Delivered To You",
    text: "Your seasonal box is packed with care and delivered direct — from our patch to your plate, without the detour.",
    image: IMAGES.stepDelivered,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Placeholder review. This is where a genuine customer's words about their seasonal box will appear once the business supplies real reviews.",
    name: "Customer Name",
    detail: "Bairnsdale · Placeholder",
  },
  {
    quote:
      "Placeholder review. A short, warm sentence about freshness, flavour or the delivery experience will sit here — supplied by the business only.",
    name: "Customer Name",
    detail: "East Gippsland · Placeholder",
  },
  {
    quote:
      "Placeholder review. Demonstration content only — no real customer identities or verified reviews are represented on this website.",
    name: "Customer Name",
    detail: "Local Customer · Placeholder",
  },
];

export function Home() {
  return (
    <>
      {/* ============================ 1 · HERO ============================ */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
        <img
          src={IMAGES.hero}
          alt="Freshly harvested seasonal vegetables in rustic wooden crates at Home Grown Harvesting"
          className="absolute inset-0 -z-10 h-full w-full object-cover kenburns"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/95 via-forest-deep/55 to-forest-deep/35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep/70 via-transparent to-transparent" />
        <div className="absolute inset-x-0 top-0 -z-10 h-[46%] bg-gradient-to-b from-forest-deep/90 via-forest-deep/40 to-transparent" />
        <div className="grain absolute inset-0 -z-10" />

        <Container className="relative pb-20 pt-36 sm:pb-24 lg:pb-28">
          <div className="grid items-end gap-14 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <Reveal>
                <Eyebrow light>Family Grown • East Gippsland • Victoria</Eyebrow>
              </Reveal>

              <Reveal delay={1}>
                <h1 className="mt-7 max-w-3xl font-serif text-[clamp(2.3rem,7vw,5.4rem)] leading-[0.98] tracking-[-0.02em] text-cream">
                  Fresh From Our Patch,
                  <br />
                  <span className="italic text-sage-light drop-shadow-[0_2px_18px_rgba(20,35,26,0.35)]">Straight To Your Door.</span>
                </h1>
              </Reveal>

              <Reveal delay={2}>
                <p className="mt-7 max-w-lg text-[15px] leading-[1.9] text-cream/75 sm:text-[16.5px]">
                  Beautiful seasonal produce, lovingly grown and hand-picked by our family in East Gippsland. Fresh, honest
                  food that brings the goodness of our garden straight to your table.
                </p>
              </Reveal>

              <Reveal delay={3}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Button to="/shop" variant="light" size="lg" arrow className="w-full sm:w-auto">
                    Shop Seasonal Boxes
                  </Button>
                  <Button to="/our-story" variant="ghost" size="lg" className="w-full sm:w-auto">
                    Our Growing Story
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={3}>
                <div className="mt-11 flex items-center gap-4">
                  <span className="h-px w-10 bg-cream/35" />
                  <p className="font-serif text-[17px] italic tracking-[0.02em] text-cream/85">Just. Tastes. Better.</p>
                </div>
              </Reveal>
            </div>

            {/* Harvest card */}
            <Reveal delay={2} className="hidden lg:block">
              <div className="rounded-2xl border border-cream/20 bg-forest-deep/35 p-7 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-cream/55">In The Garden</p>
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-sage-light">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage-light" />
                    Seasonal
                  </span>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {GROWING.slice(0, 3).map((g) => (
                    <li key={g.name} className="flex items-center justify-between gap-3 border-b border-cream/10 pb-3.5 last:border-0 last:pb-0">
                      <span className="font-serif text-[15px] text-cream/90">{g.name}</span>
                      <span className="text-[9.5px] uppercase tracking-[0.14em] text-cream/45">{g.season}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/whats-growing"
                  className="mt-6 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-cream/80 transition-colors hover:text-cream"
                >
                  See what's growing
                  <IconArrow className="h-3 w-3" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>

        <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
          <span className="text-[9px] uppercase tracking-[0.3em] text-cream/45">Scroll</span>
          <span className="relative h-11 w-px bg-cream/20">
            <span className="scroll-dot absolute -left-[2px] top-0 h-1.5 w-1.5 rounded-full bg-cream/80" />
          </span>
        </div>
      </section>

      <Marquee
        items={[
          "Hand picked",
          "Just. Tastes. Better.",
          "No-dig growing",
          "Rainwater supported",
          "Family grown in East Gippsland",
          "Delivered fresh",
        ]}
      />

      {/* ======================== 2 · BRAND INTRO ======================== */}
      <Section tone="ivory" className="py-20 lg:py-32">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div className="relative overflow-hidden rounded-[2rem] img-zoom">
                <img
                  src={IMAGES.brandIntro}
                  alt="The family working together in their East Gippsland vegetable garden"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden w-52 rounded-2xl border border-forest/10 bg-cream p-5 shadow-[0_24px_60px_-30px_rgba(36,61,45,0.5)] sm:block lg:-right-8">
                <p className="font-serif text-3xl text-forest">100%</p>
                <p className="mt-1 text-[10px] uppercase leading-relaxed tracking-[0.18em] text-earth">
                  Grown &amp; hand picked by our family
                </p>
              </div>
              <div className="absolute -left-4 top-8 hidden h-24 w-px bg-terra/50 lg:block" />
            </Reveal>

            <div>
              <SectionTitle
                eyebrow="Our Patch, Our Family"
                title={
                  <>
                    More Than Just Vegetables.
                    <br />
                    <span className="italic text-sage">A Little Patch Of Goodness.</span>
                  </>
                }
              />
              <Reveal delay={2}>
                <div className="mt-7 space-y-5 text-[15px] leading-[1.9] text-charcoal/72">
                  <p>
                    What started as a dry paddock in East Gippsland has grown into something special. Through family effort,
                    a love of the land and a commitment to growing naturally, we've created a garden that produces beautiful
                    seasonal vegetables.
                  </p>
                  <p>
                    Every harvest reflects the care we put into the soil, the plants and the food that eventually reaches your
                    table.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Button to="/about" variant="primary" size="md" arrow>
                    Get To Know Us
                  </Button>
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-charcoal/50">
                    <span className="h-px w-8 bg-sage" />
                    Bairnsdale, Victoria
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ========================= 3 · SHOP PRODUCE ======================= */}
      <Section tone="cream" id="shop" className="py-20 lg:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <SectionTitle
              eyebrow="Shop Our Seasonal Produce"
              title={
                <>
                  Good Things Are <span className="italic text-sage">Growing.</span>
                </>
              }
              intro="Every season brings something different to our garden. Explore what's fresh, what's ready and what's making its way from our patch to your plate."
            />
            <Reveal delay={2}>
              <Button to="/shop" variant="outline" size="md" arrow>
                Explore Our Produce
              </Button>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.filter((p) => p.featured).map((product, i) => (
              <Reveal key={product.id} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-12 flex flex-wrap items-center justify-center gap-2 text-center text-[11.5px] uppercase tracking-[0.16em] text-earth">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-terra" />
              Prices, box sizes and contents are placeholders until confirmed by the business
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* ======================= 4 · WHAT'S GROWING ======================= */}
      <Section tone="ivory" className="py-20 lg:py-32">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionTitle
                eyebrow="What's Currently Growing"
                title={
                  <>
                    The Garden,
                    <br />
                    <span className="italic text-sage">Right Now.</span>
                  </>
                }
                intro="Our patch changes week to week. Here's a glimpse of what's in the ground, what's coming on and what we're harvesting today."
              />
              <Reveal delay={2}>
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <Pill tone="sage">
                      <span className="h-1.5 w-1.5 rounded-full bg-sage" /> Harvesting Now
                    </Pill>
                    <Pill tone="cream">Growing Well</Pill>
                    <Pill tone="terra">Coming Soon</Pill>
                  </div>
                  <p className="max-w-sm text-[12.5px] leading-relaxed text-charcoal/55">
                    Availability shown here is demonstration content and is designed to be updated each season.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={3}>
                <Button to="/whats-growing" variant="primary" size="md" className="mt-8" arrow>
                  See What's Growing
                </Button>
              </Reveal>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {GROWING.slice(0, 5).map((item, i) => (
                <Reveal key={item.name} delay={(i % 2) as 0 | 1} className={i === 0 ? "sm:col-span-2" : ""}>
                  <div className="group relative overflow-hidden rounded-2xl img-zoom">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className={`w-full object-cover ${i === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/45 to-forest-deep/5" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            item.status === "Harvesting Now"
                              ? "bg-sage-light"
                              : item.status === "Growing Well"
                                ? "bg-cream/70"
                                : "bg-terra"
                          }`}
                        />
                        <span className="text-[9.5px] uppercase tracking-[0.18em] text-cream/70">{item.status}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-xl text-cream">{item.name}</h3>
                      <p className="mt-2 max-w-sm text-[12.5px] leading-relaxed text-cream/65">{item.description}</p>
                      <p className="mt-3 text-[9.5px] uppercase tracking-[0.18em] text-cream/45">{item.season}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ===================== 5 · WHY CHOOSE US ===================== */}
      <Section tone="cream" className="py-20 lg:py-32">
        <Container>
          <SectionTitle
            align="center"
            eyebrow="Why Home Grown Harvesting"
            title={
              <>
                Grown Properly.
                <br />
                <span className="italic text-sage">Picked Honestly.</span>
              </>
            }
            intro="Four simple reasons our produce tastes the way fresh food should."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-forest/10 bg-ivory p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-sage/50 hover:shadow-[0_30px_60px_-40px_rgba(36,61,45,0.55)]">
                  <div className="flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-sage/40 text-forest transition-colors duration-500 group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                      <f.icon className="h-7 w-7" />
                    </span>
                    <span className="font-serif text-[13px] text-charcoal/20">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-[21px] text-forest">{f.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-[1.85] text-charcoal/65">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* =================== 6 · GARDEN TO TABLE =================== */}
      <Section tone="forest" className="relative overflow-hidden py-20 lg:py-32">
        <div className="grain absolute inset-0" />
        <Container className="relative">
          <SectionTitle
            align="center"
            light
            eyebrow="From Our Garden To Your Table"
            title={
              <>
                From Our Patch <span className="italic text-sage-light">To Your Plate.</span>
              </>
            }
            intro="Three simple steps — and a whole lot of care in between."
          />

          <div className="relative mt-16">
            <div className="pointer-events-none absolute left-0 right-0 top-[38%] hidden h-px bg-gradient-to-r from-transparent via-cream/20 to-transparent lg:block" />
            <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
              {STEPS.map((step, i) => (
                <Reveal key={step.n} delay={(i % 3) as 0 | 1 | 2}>
                  <div className="group">
                    <div className="relative overflow-hidden rounded-2xl img-zoom">
                      <img
                        src={step.image}
                        alt={step.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-forest-deep/10" />
                      <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream/95 font-serif text-[13px] text-forest">
                        {step.n}
                      </span>
                    </div>
                    <h3 className="mt-6 font-serif text-[22px] text-cream">{step.title}</h3>
                    <p className="mt-3 max-w-sm text-[13.5px] leading-[1.9] text-cream/60">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ======================= 7 · FAMILY STORY ======================= */}
      <Section tone="ivory" className="py-20 lg:py-32">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div className="order-2 lg:order-1">
              <SectionTitle
                eyebrow="The Family Story"
                title={
                  <>
                    Rooted In Family.
                    <br />
                    <span className="italic text-sage">Grown With Love.</span>
                  </>
                }
              />
              <Reveal delay={2}>
                <div className="mt-7 space-y-5 text-[15px] leading-[1.9] text-charcoal/72">
                  <p>
                    Our story began with a dry paddock and a belief that good food comes from good soil. Bit by bit, season
                    after season, that paddock became a garden — built by hand, by our family, with plenty of trial, error and
                    patience.
                  </p>
                  <p>
                    We grow the way nature intended: no-dig beds that protect the soil, rainwater from the sky, and no
                    chemicals. Healthy soil grows healthy plants, and healthy plants taste the way vegetables are supposed to
                    taste.
                  </p>
                  <p>
                    The best part has always been sharing the harvest — with our neighbours, our community and families
                    across East Gippsland.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Button to="/our-story" variant="primary" size="md" arrow>
                    Read Our Story
                  </Button>
                  <Button to="/about" variant="outline" size="md">
                    About The Garden
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal className="order-1 lg:order-2">
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] img-zoom">
                  <img
                    src={IMAGES.family}
                    alt="The Home Grown Harvesting family in their market garden at golden hour"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="absolute -left-3 bottom-8 max-w-[15rem] rounded-2xl border border-forest/10 bg-cream/95 p-5 backdrop-blur lg:-left-8">
                  <p className="font-serif text-[15px] italic leading-snug text-forest">
                    "Fresh food should taste like fresh food."
                  </p>
                  <p className="mt-2 text-[9.5px] uppercase tracking-[0.2em] text-earth">Home Grown Harvesting</p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ========================== 8 · MARKETS ========================== */}
      <Section tone="cream" id="markets" className="py-20 lg:py-32">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] img-zoom">
                <img
                  src={IMAGES.markets}
                  alt="Home Grown Harvesting produce at a local East Gippsland market stall"
                  loading="lazy"
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>
            </Reveal>

            <div>
              <SectionTitle
                eyebrow="Local Markets"
                title={
                  <>
                    Catch Us At Your <span className="italic text-sage">Local Market.</span>
                  </>
                }
                intro="When our garden is producing a little extra goodness, we love sharing it with our local community. Follow along to find out where we'll be popping up next."
              />

              <Reveal delay={2}>
                <div className="mt-8 space-y-3">
                  {[
                    { label: "Next Market", value: "Date to be confirmed" },
                    { label: "Location", value: "Venue to be confirmed" },
                    { label: "Time", value: "Hours to be confirmed" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 rounded-xl border border-forest/10 bg-ivory px-5 py-4"
                    >
                      <span className="text-[10px] uppercase tracking-[0.2em] text-earth">{row.label}</span>
                      <span className="text-[13px] text-charcoal/60">{row.value}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={3}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={CONTACT.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group/btn inline-flex items-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-cream transition-all hover:bg-forest-deep"
                  >
                    <IconInstagram className="h-4 w-4" />
                    Follow On Instagram
                  </a>
                  <Button to="/contact" variant="outline" size="md">
                    Ask About Markets
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={3}>
                <p className="mt-6 text-[11.5px] leading-relaxed text-charcoal/45">
                  Market dates, venues and times are placeholders and will be published once confirmed.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ======================= 9 · TESTIMONIALS ======================= */}
      <Section tone="ivory" className="py-20 lg:py-32">
        <Container>
          <SectionTitle
            align="center"
            eyebrow="Customer Testimonials"
            title={
              <>
                Good Food. <span className="italic text-sage">Happy Customers.</span>
              </>
            }
            intro="Words from the people who share our harvest — a section ready for genuine reviews from real customers."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={(i % 3) as 0 | 1 | 2}>
                <figure className="flex h-full flex-col rounded-2xl border border-forest/10 bg-cream/60 p-8 transition-all duration-500 hover:border-sage/50 hover:bg-cream">
                  <IconQuote className="h-7 w-7 text-sage/60" />
                  <blockquote className="mt-5 flex-1 font-serif text-[16.5px] leading-[1.75] text-charcoal/75">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-7 border-t border-forest/10 pt-5">
                    <p className="font-serif text-[15px] text-forest">{t.name}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-earth">{t.detail}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-10 text-center text-[11.5px] uppercase tracking-[0.16em] text-charcoal/40">
              Demonstration testimonials — not real customer reviews
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* ======================= 10 · INSTAGRAM ======================= */}
      <Section tone="cream" className="py-20 lg:py-32">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <Eyebrow center>@homegrownharvest</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.06] text-forest">
                A Little Look Around <span className="italic text-sage">Our Patch.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 max-w-lg text-[14.5px] leading-[1.85] text-charcoal/65">
                Harvest mornings, garden beds, packed boxes and the little moments in between — follow along for the
                day-to-day of the garden.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {GALLERY.map((g, i) => (
              <Reveal key={g.src} delay={(i % 3) as 0 | 1 | 2}>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group relative block overflow-hidden rounded-xl img-zoom"
                  aria-label={`View ${g.alt} on Instagram`}
                >
                  <img src={g.src} alt={g.alt} loading="lazy" className="aspect-square w-full object-cover" />
                  <span className="absolute inset-0 grid place-items-center bg-forest-deep/55 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                    <IconInstagram className="h-6 w-6 text-cream" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 flex justify-center">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="group/btn inline-flex items-center gap-2.5 rounded-full border border-forest/25 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-forest transition-all hover:bg-forest hover:text-cream"
              >
                <IconInstagram className="h-4 w-4" />
                Follow Our Journey
              </a>
            </div>
          </Reveal>
          <Reveal>
            <p className="mt-6 text-center text-[11px] uppercase tracking-[0.16em] text-charcoal/35">
              Instagram profile link is a placeholder until confirmed
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* ======================== 11 · CLOSING CTA ======================== */}
      <ClosingCTA image={IMAGES.ctaBox} />

      {/* ====================== 12 · (Footer in layout) ====================== */}
      <Section tone="ivory" className="py-14">
        <Container>
          <Ornament className="text-sage" />
          <p className="mx-auto mt-6 max-w-xl text-center font-serif text-[17px] italic leading-relaxed text-forest/70">
            "Fresh food should taste like fresh food. It should come from people who care about what they grow."
          </p>
        </Container>
      </Section>
    </>
  );
}
