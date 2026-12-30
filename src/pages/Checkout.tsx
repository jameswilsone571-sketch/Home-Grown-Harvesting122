import { useState } from "react";
import { useCart } from "../lib/cart";
import { Link } from "../lib/router";
import { Breadcrumb, Container, Section } from "../components/sections";
import { Button, DemoNotice, Reveal } from "../components/ui";

type Fields = {
  name: string;
  email: string;
  phone: string;
  address: string;
  suburb: string;
  postcode: string;
  notes: string;
};

const EMPTY: Fields = { name: "", email: "", phone: "", address: "", suburb: "", postcode: "", notes: "" };

export function Checkout() {
  const { detailed, setQty, remove, clear } = useCart();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [placed, setPlaced] = useState(false);
  const [reference] = useState(() => `HGH-DEMO-${Math.floor(1000 + Math.random() * 9000)}`);

  const update = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = () => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email)) next.email = "Please enter a valid email address.";
    if (fields.phone.replace(/\D/g, "").length < 8) next.phone = "Please enter a contact number.";
    if (fields.address.trim().length < 4) next.address = "Please enter a delivery address.";
    if (fields.suburb.trim().length < 2) next.suburb = "Please enter your suburb or town.";
    if (fields.postcode.trim().length < 4) next.postcode = "Please enter a postcode.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setPlaced(true);
      clear();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (placed) {
    return (
      <Section tone="ivory" className="py-24 lg:py-32">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <Reveal>
              <span className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-sage/40 bg-cream">
                <svg viewBox="0 0 32 32" fill="none" className="h-9 w-9 text-forest" aria-hidden="true">
                  <path d="M7 17l6 6 12-13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Reveal>
            <Reveal delay={1}>
              <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-earth">Demonstration Order</p>
              <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,3rem)] leading-tight text-forest">
                Thank you — your harvest is reserved.
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-[14.5px] leading-[1.9] text-charcoal/65">
                This is a simulated checkout. No payment has been taken and no real order has been sent. In a live store, the
                team at Home Grown Harvesting would confirm your delivery details and harvest date by email.
              </p>
              <p className="mt-5 inline-block rounded-full border border-forest/15 bg-cream px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-forest">
                Demo reference · {reference}
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button to="/shop" variant="primary" size="md" arrow>
                  Back To Shop
                </Button>
                <Button to="/contact" variant="outline" size="md">
                  Contact The Grower
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shop", to: "/shop" }, { label: "Checkout" }]} />

      <Section tone="ivory" className="pb-20 pt-8 lg:pb-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-earth">Checkout</p>
              <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] leading-tight text-forest">Complete Your Order</h1>
            </div>
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-charcoal/45">
              <span className="text-forest">01 Details</span>
              <span className="h-px w-8 bg-forest/20" />
              <span>02 Confirmation</span>
            </div>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            {/* Form */}
            <div>
              <h2 className="font-serif text-xl text-forest">Delivery Details</h2>
              <p className="mt-2 text-[12.5px] text-charcoal/55">
                Demonstration form — nothing is submitted or stored.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <Field label="Full Name" value={fields.name} error={errors.name} onChange={(v) => update("name", v)} className="sm:col-span-2" />
                <Field label="Email" type="email" value={fields.email} error={errors.email} onChange={(v) => update("email", v)} />
                <Field label="Phone" type="tel" value={fields.phone} error={errors.phone} onChange={(v) => update("phone", v)} />
                <Field label="Delivery Address" value={fields.address} error={errors.address} onChange={(v) => update("address", v)} className="sm:col-span-2" />
                <Field label="Suburb / Town" value={fields.suburb} error={errors.suburb} onChange={(v) => update("suburb", v)} />
                <Field label="Postcode" value={fields.postcode} error={errors.postcode} onChange={(v) => update("postcode", v)} />
                <Field
                  label="Delivery Notes (optional)"
                  value={fields.notes}
                  onChange={(v) => update("notes", v)}
                  textarea
                  className="sm:col-span-2"
                />
              </div>

              <div className="mt-7 rounded-xl border border-forest/10 bg-cream/60 p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-earth">Payment</p>
                <p className="mt-2 text-[13px] leading-relaxed text-charcoal/60">
                  Payment gateway not connected. Online payments will be enabled once Home Grown Harvesting confirms its
                  preferred provider and delivery pricing. No card details are requested on this demonstration site.
                </p>
              </div>

              <Button onClick={submit} variant="primary" size="lg" className="mt-7 w-full sm:w-auto" arrow>
                Place Demonstration Order
              </Button>

              <DemoNotice>
                This checkout is simulated for demonstration purposes only. No payment is collected and no order is
                transmitted.
              </DemoNotice>
            </div>

            {/* Summary */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-forest/10 bg-cream/50 p-6">
                <h2 className="font-serif text-xl text-forest">Order Summary</h2>

                {detailed.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-[13.5px] text-charcoal/60">Your box is empty.</p>
                    <Button to="/shop" variant="outline" size="sm" className="mt-5">
                      Browse Produce
                    </Button>
                  </div>
                ) : (
                  <>
                    <ul className="mt-5 divide-y divide-forest/10">
                      {detailed.map(({ product, qty }) => (
                        <li key={product.id} className="flex gap-4 py-4">
                          <img src={product.image} alt={product.name} className="h-20 w-16 rounded-lg object-cover" loading="lazy" />
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <Link to={`/shop/${product.slug}`} className="font-serif text-[14px] leading-snug text-forest hover:text-earth">
                                {product.name}
                              </Link>
                              <button
                                onClick={() => remove(product.id)}
                                aria-label={`Remove ${product.name}`}
                                className="text-[10px] uppercase tracking-[0.14em] text-charcoal/35 hover:text-terra"
                              >
                                Remove
                              </button>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center rounded-full border border-forest/15">
                                <button
                                  onClick={() => setQty(product.id, qty - 1)}
                                  aria-label="Decrease quantity"
                                  className="grid h-7 w-7 place-items-center text-forest/70"
                                >
                                  −
                                </button>
                                <span className="w-6 text-center text-[12px] text-forest">{qty}</span>
                                <button
                                  onClick={() => setQty(product.id, qty + 1)}
                                  aria-label="Increase quantity"
                                  className="grid h-7 w-7 place-items-center text-forest/70"
                                >
                                  +
                                </button>
                              </div>
                              <span className="text-[11px] uppercase tracking-[0.14em] text-charcoal/40">$XX.XX</span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-5 space-y-3 border-t border-forest/10 pt-5 text-[13px]">
                      <div className="flex justify-between text-charcoal/65">
                        <dt>Subtotal</dt>
                        <dd className="font-serif text-[15px] text-forest">$XX.XX</dd>
                      </div>
                      <div className="flex justify-between text-charcoal/65">
                        <dt>Delivery</dt>
                        <dd className="text-[11.5px] uppercase tracking-[0.14em] text-charcoal/45">To be confirmed</dd>
                      </div>
                      <div className="flex justify-between border-t border-forest/10 pt-3">
                        <dt className="text-[11px] uppercase tracking-[0.16em] text-earth">Total</dt>
                        <dd className="font-serif text-lg text-forest">$XX.XX</dd>
                      </div>
                    </dl>
                  </>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2 px-2 text-[11px] uppercase tracking-[0.14em] text-charcoal/40">
                <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M4 7V5a4 4 0 0 1 8 0v2M3 7h10v7H3z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
                No payment details are collected
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  textarea = false,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  textarea?: boolean;
  className?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[10px] uppercase tracking-[0.18em] text-earth">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full resize-none rounded-xl border border-forest/15 bg-ivory px-4 py-3 text-[13.5px] text-forest outline-none transition-colors focus:border-sage"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          className={`mt-2 w-full rounded-xl border bg-ivory px-4 py-3 text-[13.5px] text-forest outline-none transition-colors focus:border-sage ${
            error ? "border-terra" : "border-forest/15"
          }`}
        />
      )}
      {error && <p className="mt-1.5 text-[11px] text-terra">{error}</p>}
    </div>
  );
}
