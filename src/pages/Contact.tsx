import { useState } from "react";
import { CONTACT, IMAGES } from "../data/products";
import { Breadcrumb, Container, PageHero, Section } from "../components/sections";
import { Button, DemoNotice, Reveal, SectionTitle } from "../components/ui";
import { IconInstagram } from "../components/icons";

const ENQUIRIES = ["Seasonal produce box", "Delivery question", "Local markets", "Wholesale / business", "Something else"];

type Form = { name: string; email: string; phone: string; enquiry: string; message: string };
const EMPTY: Form = { name: "", email: "", phone: "", enquiry: ENQUIRIES[0], message: "" };

export function Contact() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);

  const update = (k: keyof Form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof Form, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "Please enter a valid email address.";
    if (form.phone.trim() && form.phone.replace(/\D/g, "").length < 8) next.phone = "Please check your phone number.";
    if (form.message.trim().length < 10) next.message = "Please add a little more detail (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
      setForm(EMPTY);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Home Grown Harvesting"
        title={
          <>
            Let's Talk <span className="italic text-sage-light">Fresh Food.</span>
          </>
        }
        intro="Questions about a box, delivery to your area or where we'll be at markets next? We'd love to hear from you."
        image={IMAGES.soilHands}
        compact
      />

      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />

      <Section tone="ivory" className="pb-20 pt-10 lg:pb-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            {/* Form */}
            <div>
              <SectionTitle
                eyebrow="Send A Message"
                title={
                  <>
                    We're Here To <span className="italic text-sage">Help.</span>
                  </>
                }
              />

              {sent ? (
                <Reveal>
                  <div className="mt-9 rounded-2xl border border-sage/40 bg-cream p-8">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-sage/40 bg-ivory">
                      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 text-forest" aria-hidden="true">
                        <path d="M7 17l6 6 12-13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <h3 className="mt-5 font-serif text-2xl text-forest">Thank you — message received.</h3>
                    <p className="mt-3 max-w-md text-[13.5px] leading-[1.9] text-charcoal/65">
                      This is a demonstration confirmation. No message has actually been sent and nothing has been stored. In a
                      live site, your enquiry would reach Home Grown Harvesting directly.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Button onClick={() => setSent(false)} variant="primary" size="sm">
                        Send Another Message
                      </Button>
                      <Button to="/shop" variant="outline" size="sm" arrow>
                        Browse Produce
                      </Button>
                    </div>
                  </div>
                </Reveal>
              ) : (
                <form onSubmit={submit} className="mt-9 grid gap-5 sm:grid-cols-2" noValidate>
                  <Field label="Name" value={form.name} error={errors.name} onChange={(v) => update("name", v)} />
                  <Field label="Email" type="email" value={form.email} error={errors.email} onChange={(v) => update("email", v)} />
                  <Field label="Phone (optional)" type="tel" value={form.phone} error={errors.phone} onChange={(v) => update("phone", v)} />
                  <div>
                    <label htmlFor="enquiry" className="block text-[10px] uppercase tracking-[0.18em] text-earth">
                      Enquiry Type
                    </label>
                    <select
                      id="enquiry"
                      value={form.enquiry}
                      onChange={(e) => update("enquiry", e.target.value)}
                      className="mt-2 w-full appearance-none rounded-xl border border-forest/15 bg-ivory px-4 py-3 text-[13.5px] text-forest outline-none transition-colors focus:border-sage"
                    >
                      {ENQUIRIES.map((e) => (
                        <option key={e}>{e}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-[10px] uppercase tracking-[0.18em] text-earth">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      aria-invalid={!!errors.message}
                      className={`mt-2 w-full resize-none rounded-xl border bg-ivory px-4 py-3 text-[13.5px] leading-relaxed text-forest outline-none transition-colors focus:border-sage ${
                        errors.message ? "border-terra" : "border-forest/15"
                      }`}
                      placeholder="Tell us what you'd like to know…"
                    />
                    {errors.message && <p className="mt-1.5 text-[11px] text-terra">{errors.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <Button type="submit" variant="primary" size="lg" arrow>
                      Send Message
                    </Button>
                  </div>
                </form>
              )}

              <DemoNotice>
                This contact form is a demonstration only — submissions are not sent or stored. Connect a form service or email
                handler before launch.
              </DemoNotice>
            </div>

            {/* Details */}
            <aside className="space-y-4">
              <Reveal>
                <div className="rounded-2xl bg-forest p-8 text-cream">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-cream/50">Get In Touch</p>
                  <ul className="mt-6 space-y-5 text-[13.5px]">
                    <li>
                      <p className="text-[9.5px] uppercase tracking-[0.2em] text-cream/45">Email</p>
                      <a href={`mailto:${CONTACT.email}`} className="mt-1.5 block break-words font-serif text-[16px] text-cream hover:text-sage-light">
                        {CONTACT.email}
                      </a>
                      <p className="mt-1 text-[10.5px] text-cream/40">Please verify — existing site lists a shorter address</p>
                    </li>
                    <li>
                      <p className="text-[9.5px] uppercase tracking-[0.2em] text-cream/45">Phone</p>
                      <a href={CONTACT.phoneHref} className="mt-1.5 block font-serif text-[16px] text-cream hover:text-sage-light">
                        {CONTACT.phone}
                      </a>
                    </li>
                    <li>
                      <p className="text-[9.5px] uppercase tracking-[0.2em] text-cream/45">Location</p>
                      <p className="mt-1.5 leading-relaxed text-cream/75">
                        Bairnsdale
                        <br />
                        East Gippsland, Victoria
                        <br />
                        Australia
                      </p>
                      <p className="mt-1 text-[10.5px] text-cream/40">Street address to be confirmed</p>
                    </li>
                  </ul>

                  <a
                    href={CONTACT.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-cream/25 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-cream/85 transition-colors hover:bg-cream hover:text-forest"
                  >
                    <IconInstagram className="h-4 w-4" />
                    Instagram
                  </a>
                </div>
              </Reveal>

              <Reveal delay={1}>
                <div className="overflow-hidden rounded-2xl img-zoom">
                  <img
                    src={IMAGES.markets}
                    alt="Home Grown Harvesting market stall"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </Reveal>

              <Reveal delay={2}>
                <div className="flex items-center gap-3 rounded-2xl border border-dashed border-forest/20 px-5 py-4 text-[12px] text-charcoal/50">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-forest">
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                      <path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z" stroke="currentColor" strokeWidth="1.3" />
                      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  </span>
                  Map and street address will be added once the business confirms its public location.
                </div>
              </Reveal>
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
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <div>
      <label htmlFor={id} className="block text-[10px] uppercase tracking-[0.18em] text-earth">
        {label}
      </label>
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
      {error && <p className="mt-1.5 text-[11px] text-terra">{error}</p>}
    </div>
  );
}
