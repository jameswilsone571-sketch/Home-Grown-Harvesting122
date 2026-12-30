import { BLOG_POSTS, IMAGES } from "../data/products";
import { Link, useRouter } from "../lib/router";
import { Breadcrumb, ClosingCTA, Container, PageHero, Section } from "../components/sections";
import { Button, DemoNotice, Pill, Reveal, SectionTitle } from "../components/ui";
import { IconArrow } from "../components/icons";
import { Eyebrow } from "../components/ui";

export function Blog() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      <PageHero
        eyebrow="From The Garden"
        title={
          <>
            Notes, Seasons &amp; <span className="italic text-sage-light">Stories.</span>
          </>
        }
        intro="Thoughts on growing, eating seasonally and life in an East Gippsland garden."
        image={IMAGES.gardenBeds}
        compact
      />

      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "From The Garden" }]} />

      <Section tone="ivory" className="pb-16 pt-10 lg:pb-24">
        <Container>
          <Reveal>
            <Link to={`/blog/${featured.id}`} className="group grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="overflow-hidden rounded-2xl img-zoom">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="aspect-[16/11] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <Pill tone="sage">Featured</Pill>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/40">
                    {featured.category} · {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-5 font-serif text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.08] text-forest transition-colors group-hover:text-earth">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-lg text-[14.5px] leading-[1.9] text-charcoal/65">{featured.excerpt}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.2em] text-forest">
                  Read The Article
                  <IconArrow className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.id} delay={(i % 3) as 0 | 1 | 2}>
                <article className="group flex h-full flex-col">
                  <Link to={`/blog/${post.id}`} className="overflow-hidden rounded-2xl img-zoom">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </Link>
                  <div className="mt-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-charcoal/40">
                    <span className="text-earth">{post.category}</span>
                    <span className="h-1 w-1 rounded-full bg-charcoal/20" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-[20px] leading-snug text-forest">
                    <Link to={`/blog/${post.id}`} className="link-underline">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13px] leading-[1.85] text-charcoal/60">{post.excerpt}</p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="mt-5 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-forest/70 transition-colors hover:text-forest"
                  >
                    Read More
                    <IconArrow className="h-3 w-3" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <DemoNotice>
            These articles are demonstration content written for this redesign. They are not previously published posts and
            should be replaced with genuine garden updates from Home Grown Harvesting.
          </DemoNotice>
        </Container>
      </Section>

      <ClosingCTA
        image={IMAGES.ctaBox}
        eyebrow="Stay In The Loop"
        title="Good Things, Grown Slowly."
        text="The best way to follow along is to eat with the seasons — start with a seasonal box."
        primary={{ label: "Shop Seasonal Produce", to: "/shop" }}
        secondary={{ label: "Follow On Instagram", to: "/contact" }}
      />
    </>
  );
}

export function BlogPost() {
  const { path } = useRouter();
  const slug = path.replace("/blog/", "");
  const post = BLOG_POSTS.find((p) => p.id === slug);

  if (!post) {
    return (
      <Section tone="ivory" className="py-32">
        <Container className="text-center">
          <p className="font-serif text-3xl text-forest">That article isn't here.</p>
          <Button to="/blog" variant="primary" size="md" className="mt-8" arrow>
            Back To From The Garden
          </Button>
        </Container>
      </Section>
    );
  }

  const others = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "From The Garden", to: "/blog" }, { label: post.category }]} />

      <Section tone="ivory" className="pb-16 pt-8 lg:pb-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <Eyebrow center>
                {post.category} · {post.readTime}
              </Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-6 font-serif text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.06] text-forest">{post.title}</h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.9] text-charcoal/65">{post.excerpt}</p>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <div className="mt-12 overflow-hidden rounded-[2rem]">
              <img src={post.image} alt={post.title} className="aspect-[16/9] w-full object-cover" loading="lazy" />
            </div>
          </Reveal>

          <div className="mx-auto mt-14 max-w-2xl">
            <article className="space-y-6 text-[15.5px] leading-[1.95] text-charcoal/75">
              <p className="font-serif text-[20px] italic leading-[1.7] text-forest/85">
                This is a demonstration article. Once the business supplies real garden writing, this layout is ready for it
                — long-form, comfortable and photo-led.
              </p>
              <p>
                Good food begins long before the kitchen. It begins in the soil, in the choice of what to grow and when, and
                in the patience to let a plant finish doing its work. In our garden that means following the seasons rather
                than fighting them, and accepting that the best-tasting vegetables are rarely the fastest-growing ones.
              </p>
              <h2 className="pt-4 font-serif text-[26px] leading-snug text-forest">Growing with the season, not against it</h2>
              <p>
                When a vegetable is harvested at the moment it is naturally ready, everything about it is better — the
                texture, the sweetness, the way it holds together in a pan. It also needs far less help to get to you, which
                is why our boxes look different from one month to the next.
              </p>
              <blockquote className="border-l-2 border-sage pl-6 font-serif text-[21px] italic leading-[1.6] text-forest">
                "Fresh food should taste like fresh food. It should come from people who care about what they grow."
              </blockquote>
              <p>
                Caring for the soil is the quiet part of this work and the part that matters most. No-dig beds, mulch,
                compost and rainwater all point in the same direction: build ground that can look after itself, and the
                vegetables will follow.
              </p>
              <h2 className="pt-4 font-serif text-[26px] leading-snug text-forest">What that means for your table</h2>
              <p>
                Simply this: food with flavour, grown close to home, harvested by hand and delivered fresh. Everything else
                in this website is decoration around that idea.
              </p>
            </article>

            <DemoNotice>
              Demonstration article — replace this copy with genuine writing from Home Grown Harvesting. No author, date or
              claims have been invented.
            </DemoNotice>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-6">
              <Button to="/blog" variant="outline" size="sm">
                All Articles
              </Button>
              <Button to="/shop" variant="primary" size="sm" arrow>
                Shop The Harvest
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="cream" className="py-16 lg:py-24">
        <Container>
          <SectionTitle eyebrow="Keep Reading" title={<>More From The Garden.</>} />
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {others.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) as 0 | 1 | 2}>
                <article className="group">
                  <Link to={`/blog/${p.id}`} className="overflow-hidden rounded-2xl img-zoom">
                    <img src={p.image} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  </Link>
                  <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-earth">{p.readTime}</p>
                  <h3 className="mt-2 font-serif text-[18px] leading-snug text-forest">
                    <Link to={`/blog/${p.id}`} className="link-underline">
                      {p.title}
                    </Link>
                  </h3>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
