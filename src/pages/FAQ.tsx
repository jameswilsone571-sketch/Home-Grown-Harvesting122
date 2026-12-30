import { useState } from "react";
import { FAQS, IMAGES } from "../data/products";
import { Breadcrumb, ClosingCTA, Container, PageHero, Section } from "../components/sections";
import { Button, DemoNotice, Reveal, SectionTitle } from "../components/ui";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        eyebrow="Questions & Answers"
        title={
          <>
            Everything You <span className="italic text-sage-light">Might Ask.</span>
          </>
        }
        intro="How we grow, how ordering works and how to get in touch. Anything we haven't answered, just ask."
        image={IMAGES.gardenDetail}
        compact
      />

      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "FAQ" }]} />

      <Section tone="ivory" className="pb-16 pt-10 lg:pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionTitle
                eyebrow="Good To Know"
                title={
                  <>
                    A Few Things, <span className="italic text-sage">Explained.</span>
                  </>
                }
                intro="Honest answers about the garden and the harvest — with placeholders where the business still needs to confirm the details."
              />
              <Reveal delay={2}>
                <div className="mt-8 rounded-2xl border border-forest/10 bg-cream/60 p-6">
                  <p className="font-serif text-[17px] text-forest">Still curious?</p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-charcoal/60">
                    We're happy to talk produce, delivery or market days. Send us a message and we'll get back to you.
                  </p>
                  <Button to="/contact" variant="primary" size="sm" className="mt-5" arrow>
                    Contact Us
                  </Button>
                </div>
              </Reveal>
            </div>

            <div>
              <div className="divide-y divide-forest/10 border-y border-forest/10">
                {FAQS.map((item, i) => {
                  const isOpen = open === i;
                  return (
                    <Reveal key={item.q} delay={(i % 3) as 0 | 1 | 2}>
                      <div>
                        <button
                          onClick={() => setOpen(isOpen ? null : i)}
                          aria-expanded={isOpen}
                          className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                        >
                          <span className="flex gap-4">
                            <span className="mt-1 font-serif text-[11px] text-sage">{String(i + 1).padStart(2, "0")}</span>
                            <span
                              className={`font-serif text-[17.5px] leading-snug transition-colors sm:text-[19px] ${
                                isOpen ? "text-forest" : "text-forest/80 group-hover:text-forest"
                              }`}
                            >
                              {item.q}
                            </span>
                          </span>
                          <span
                            className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                              isOpen ? "rotate-45 border-forest bg-forest text-cream" : "border-forest/20 text-forest/60"
                            }`}
                            aria-hidden="true"
                          >
                            <svg viewBox="0 0 12 12" fill="none" className="h-2.5 w-2.5">
                              <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                            </svg>
                          </span>
                        </button>
                        <div className={`accordion-content ${isOpen ? "open" : ""}`}>
                          <div className="accordion-inner">
                            <p className="pb-6 pl-8 pr-10 text-[13.5px] leading-[1.95] text-charcoal/65">{item.a}</p>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <DemoNotice>
                Several answers include placeholder notes because delivery areas, ordering rules and availability are not yet
                confirmed. These will be replaced with verified business information before launch.
              </DemoNotice>
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCTA
        image={IMAGES.markets}
        eyebrow="Talk To A Grower"
        title="Prefer To Ask Us Directly?"
        text="Call, email or send a message — we're a small family business, so you'll be talking to the people who grow your food."
        primary={{ label: "Contact Us", to: "/contact" }}
        secondary={{ label: "Shop Seasonal Boxes", to: "/shop" }}
      />
    </>
  );
}
