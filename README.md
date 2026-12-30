# Home Grown Harvesting — Premium Website Redesign

A complete, multi-page, shoppable demonstration website for **Home Grown Harvesting**
(Bairnsdale, East Gippsland, Victoria) — *Just. Tastes. Better.*

Built with **React + TypeScript + Vite + Tailwind CSS v4**, self-hosted fonts, and
locally stored photography so the site works offline and loads fast.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home (12 sections: hero → closing CTA) |
| `/about` | About Us — family, philosophy, no-dig growing |
| `/shop` | Shop — search, category filters, sorting, cart |
| `/shop/:slug` | Product details (8 products) |
| `/checkout` | Simulated checkout + confirmation |
| `/whats-growing` | What's Currently Growing + harvest updates |
| `/our-story` | Our Story — dry paddock to garden narrative |
| `/blog` + `/blog/:id` | From The Garden journal + article template |
| `/faq` | FAQ accordions |
| `/contact` | Contact form (validated, demo confirmation) |
| `/privacy`, `/terms` | Policy templates |

## Design system

- **Colours** `#243D2D` forest · `#879B78` sage · `#F7F3E9` cream · `#FFFEFA` ivory ·
  `#8A674B` earth · `#BD795B` terracotta · `#292D27` charcoal
- **Type** Playfair Display (headings, self-hosted) + DM Sans (body, self-hosted)
- Reusable components: Header, Footer, Hero/PageHero, ProductCard, testimonial & article
  cards, CTA sections, forms, cart drawer, reveal animations.

## What still needs real content (all clearly marked in the UI)

1. **Pricing** — every price shows `$XX.XX` with "Price to be confirmed".
2. **Box sizes / contents / weights** — placeholders on product and shop pages.
3. **Delivery area, days, fees, cut-off** — placeholders on product + checkout.
4. **Market dates, venues, times** — placeholder rows in the homepage markets section.
5. **Testimonials** — sample text, explicitly labelled as demonstration only.
6. **Blog articles** — demonstration copy, labelled as such.
7. **Instagram / Facebook URLs** — currently generic placeholders.
8. **Email address** — `homegrown.harvest@outlook.com.au` used; the existing site lists
   `homegrown.harvest@outlook.com`. Please confirm before launch.
9. **Street address** — deliberately omitted (no invented address).
10. **Legal pages** — placeholder policy copy to be reviewed.

Content lives in `src/data/products.ts` (single source of truth for products, growing
season, journal posts, FAQ, gallery, contact details) — easy to update each season.

## Demo behaviour

Add-to-cart, quantity changes, removals, cart drawer, checkout and both forms all work,
but nothing is transmitted: no payments, no real orders, no emails, no data stored.
