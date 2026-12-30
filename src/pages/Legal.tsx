import { CONTACT } from "../data/products";
import { Breadcrumb, Container, Section } from "../components/sections";
import { Button, DemoNotice } from "../components/ui";

export function Legal({ type }: { type: "privacy" | "terms" }) {
  const isPrivacy = type === "privacy";

  return (
    <>
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: isPrivacy ? "Privacy Policy" : "Terms & Conditions" }]} />

      <Section tone="ivory" className="pb-20 pt-8 lg:pb-28">
        <Container>
          <div className="mx-auto max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-earth">Home Grown Harvesting</p>
            <h1 className="mt-4 font-serif text-[clamp(2rem,4.4vw,3.2rem)] leading-tight text-forest">
              {isPrivacy ? "Privacy Policy" : "Terms & Conditions"}
            </h1>
            <p className="mt-4 text-[13px] text-charcoal/50">
              Template copy for this demonstration website — to be reviewed by the business before launch.
            </p>

            <div className="mt-10 space-y-8 text-[14px] leading-[1.95] text-charcoal/70">
              {isPrivacy ? (
                <>
                  <section>
                    <h2 className="font-serif text-xl text-forest">What we collect</h2>
                    <p className="mt-2">
                      [Placeholder] In a live store, Home Grown Harvesting would collect only the information needed to
                      prepare and deliver your order — such as your name, contact details and delivery address — along with any
                      message you send through the contact form.
                    </p>
                  </section>
                  <section>
                    <h2 className="font-serif text-xl text-forest">How it is used</h2>
                    <p className="mt-2">
                      [Placeholder] Information would be used to fulfil orders, arrange delivery and respond to enquiries. It
                      would not be sold or shared for unrelated marketing.
                    </p>
                  </section>
                  <section>
                    <h2 className="font-serif text-xl text-forest">This demonstration site</h2>
                    <p className="mt-2">
                      This website is a design demonstration. Forms are simulated and no personal information is transmitted or
                      stored. No analytics or tracking cookies are implemented in this build.
                    </p>
                  </section>
                  <section>
                    <h2 className="font-serif text-xl text-forest">Contact</h2>
                    <p className="mt-2">
                      Questions about privacy can be directed to{" "}
                      <a href={`mailto:${CONTACT.email}`} className="text-forest underline decoration-sage/50 underline-offset-2">
                        {CONTACT.email}
                      </a>{" "}
                      or {CONTACT.phone}.
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <section>
                    <h2 className="font-serif text-xl text-forest">Orders</h2>
                    <p className="mt-2">
                      [Placeholder] Ordering, cut-off times, substitutions and cancellation rules are to be confirmed by Home
                      Grown Harvesting. Seasonal boxes contain produce that varies with the harvest.
                    </p>
                  </section>
                  <section>
                    <h2 className="font-serif text-xl text-forest">Pricing &amp; payment</h2>
                    <p className="mt-2">
                      [Placeholder] No prices or payment terms are published on this demonstration site. Payment processing is
                      not connected.
                    </p>
                  </section>
                  <section>
                    <h2 className="font-serif text-xl text-forest">Delivery</h2>
                    <p className="mt-2">
                      [Placeholder] Delivery areas, days and fees are to be confirmed. This demonstration site does not
                      calculate delivery.
                    </p>
                  </section>
                  <section>
                    <h2 className="font-serif text-xl text-forest">Use of this website</h2>
                    <p className="mt-2">
                      This site is a design demonstration prepared for Home Grown Harvesting. Product photography and
                      testimonial text are placeholders and are not to be relied upon as statements of the business.
                    </p>
                  </section>
                </>
              )}
            </div>

            <DemoNotice>
              This page is placeholder legal copy and is not legal advice. Replace with reviewed policies before the site goes
              live.
            </DemoNotice>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button to="/contact" variant="primary" size="sm" arrow>
                Contact Us
              </Button>
              <Button to="/" variant="outline" size="sm">
                Back To Home
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
