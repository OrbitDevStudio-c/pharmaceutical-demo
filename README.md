# NovaCure Pharma — Pharmaceutical Corporate Website Demo

A multi-page corporate website for **NovaCure Pharma**, a fictional pharmaceutical company headquartered in Ahmedabad, India, with business offices in London and Boston. It is a demo built by [OrbitDevStudio](https://orbit-dev-studio.vercel.app/) to show a modern, accessible corporate website for the life-sciences sector.

> **Demonstration only.** The company, people, products, brand names, facilities, addresses, statistics, development programmes, milestones and testimonials are all fictional. The site does not claim any real certification, regulatory approval, inspection outcome or clinical trial. Product datasheets are marked as demonstration documents. Forms do not send data anywhere.

---

## Tech stack

| Area       | Tool                                                                    |
| ---------- | ----------------------------------------------------------------------- |
| Framework  | Next.js 16.2 (App Router, Turbopack), React 19.2, TypeScript            |
| Styling    | Tailwind CSS v4 (theme tokens in `src/app/globals.css`, no config file) |
| Font       | Inter via `next/font/google`                                            |
| Animation  | framer-motion 12 (respects `prefers-reduced-motion`)                    |
| Icons      | lucide-react                                                            |
| Hosting    | Netlify (`@netlify/plugin-nextjs`, see `netlify.toml`)                  |

No runtime dependencies were added for the multi-page expansion. The PDF datasheets come from a small built-in generator (`src/lib/datasheet-pdf.ts`).

> **Note:** Next.js 16 has breaking changes compared with older versions. Read the guides in `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages are statically generated)
npm run start    # serve the production build
npm run lint     # ESLint
```

Set `NEXT_PUBLIC_SITE_URL` (or rely on Netlify's `URL`) so canonical URLs, Open Graph tags and the sitemap use the live domain.

---

## Pages

| Route | Content |
|-------|---------|
| `/` | Home: hero, quality frameworks, about preview, product categories, why NovaCure, the original global network map (offices / supply network toggle), R&D process, stats, partner testimonials, insights, and an enquiry section. |
| `/about` | Overview, company story (2008 to today), mission and vision, 6 core values, leadership team (8 text-only profile cards that open a detail dialog), milestones 2008–2026, 4 facilities in India, and the interactive global presence map. |
| `/products` | Catalogue of 23 products in 7 categories. Search, filters for category, dosage form and therapeutic area (with counts), sorting, removable filter chips, and `?category=` deep links. |
| `/products/[slug]` | Product overview, identification table, packaging and storage, documentation (downloadable PDF datasheet), related products, and an enquiry form pre-filled with the product. |
| `/datasheets/[slug].pdf` | A real, generated PDF datasheet for every product, marked as a demonstration document. |
| `/research` | R&D overview, 5 capability areas (tabs), 7 therapeutic areas, a 7-stage development lifecycle, an illustrative pipeline of 7 programmes (stated as not clinical trials), and the research team. |
| `/manufacturing` | Dosage-form capabilities, 6 infrastructure areas, an 8-step process flow, quality philosophy and 10 quality-system elements, a testing table, and a section that explains certifications and standards honestly. |
| `/insights`, `/insights/[slug]` | Four articles with author, date and read time. |
| `/contact` | Enquiry form (pre-filled from `?product=` and `?topic=`), next steps, a pharmacovigilance notice, offices and facilities. |
| `/legal/[slug]` | Demonstration disclaimer, privacy policy, terms of use, pharmacovigilance. |
| `sitemap.xml`, `robots.txt` | Generated from the data files. |

Navigation: Home, Company, Products, Research, Manufacturing, Global Presence, Insights, Contact. Desktop dropdowns open on hover and keyboard focus. The active page is highlighted; on `/about`, Global Presence takes over from Company while the map section is on screen. On mobile, a drawer with accordions closes on Esc and locks page scrolling.

---

## Project structure

```
src/
├── app/                      # Routes (see table above), layout, sitemap, robots, 404
│   └── datasheets/[file]/route.ts   # Static PDF datasheet route
├── data/                     # All content: edit these to change the site
│   ├── company.ts            # Company facts, stats, mission/vision, values, milestones, offices, map pins
│   ├── people.ts             # Leadership and research team
│   ├── facilities.ts         # Facilities in India
│   ├── products.ts           # Categories, therapeutic areas, 23 products, helpers
│   ├── research.ts           # Capabilities, therapeutic areas, lifecycle, pipeline
│   ├── manufacturing.ts      # Capabilities, infrastructure, process, quality, testing, frameworks
│   ├── insights.ts           # Articles
│   ├── legal.ts              # Legal pages
│   └── navigation.ts         # Header and footer navigation
├── lib/
│   ├── site.ts               # Site URL and the pageMetadata() helper (title, canonical, OG, Twitter)
│   └── datasheet-pdf.ts      # Dependency-free PDF writer for product datasheets
└── components/
    ├── layout/               # Header, Footer
    ├── sections/             # Homepage sections
    ├── products/             # ProductCatalogue, ProductCard, ProductPack (SVG packs), CatalogueWithParams
    ├── forms/                # EnquiryForm, ContactFormWithParams
    ├── maps/                 # PresenceMap (interactive world map on /about)
    ├── people/               # PeopleGrid with profile dialogs
    ├── research/             # CapabilityTabs
    ├── providers/            # MotionProvider (reduced-motion support)
    └── ui/                   # Button, ButtonLink, Container, PageHero, SectionHeading, Breadcrumbs,
                              # Reveal, Portrait, DemoNotice
public/images/
├── photos/                   # Optimised WebP photography (illustrative)
├── brand/                    # NovaCure mark, OrbitDevStudio mark
├── og-default.jpg            # Default Open Graph image (1200×630)
└── world-map.svg             # CC BY-SA 3.0, attribution shown under the map
```

---

## Design system

### Colours

Brand tokens are defined in `@theme` in `src/app/globals.css` and used as Tailwind classes (`bg-primary`, `text-teal-accent`, …).

| Token | Hex | Used for |
|-------|-----|----------|
| `primary` | `#0A66C2` | Main brand blue: buttons, links, active states |
| `primary-dark` | `#0854A0` | Hover state of primary |
| `primary-light` | `#EBF4FC` | Background of blue labels and icons |
| `teal-accent` | `#0D9488` | Secondary accent: highlights, checkmarks, gradient end |
| `teal-dark` | `#0F766E` | Teal text on light backgrounds |
| `teal-light` | `#F0FDFA` | Background of teal labels |

- **Neutrals:** Tailwind `slate`. Dark sections and heroes use `slate-950`.
- **Therapeutic-area accents:** each area has one colour, used on product packs, cards and tags (`areaColors` in `ProductPack.tsx`).
- **Notices:** amber for demonstration and safety notices.

### Typography, shape and motion

- **Type:** Inter. Headings use `font-extrabold tracking-tight`; eyebrow labels are small uppercase tracked text.
- **Shape:** `rounded-full` buttons and pills, `rounded-3xl` cards, `max-w-7xl` container.
- **Motion:** gentle fade-in on scroll (`Reveal`), card hover lifts, map route animation. Everything respects the reduced-motion setting.
- **Utilities in `globals.css`:** `.bg-dot-grid(-dark)`, `.glass`, `.glass-panel(-dark)`, `.border-glow`, `.glow-blob`, and `scroll-padding-top` for the fixed header.

### Reusable components

- **`ButtonLink` / `Button`:** both use `buttonClasses()` from `button-styles.ts`. Variants: `primary`, `secondary`, `outline`, `glass`, `light`, `ghost-light`.
- **`PageHero`:** `image`, `dark` or `light` hero with breadcrumbs.
- **`SectionHeading`:** eyebrow, title and description, with alignment and tone options.
- **`EnquiryForm`:** validated form with product and topic pre-fill and a demonstration confirmation state.
- **`PeopleGrid`:** text-only leadership and research cards (no photos) with a profile dialog.
- **`Portrait`:** monogram avatar, used for article authors.
- **`DemoNotice`:** standard "fictional content" notice that links to the disclaimer.

---

## Accessibility and SEO

- Skip link, semantic landmarks, keyboard-accessible dropdowns, ARIA tabs, native `<dialog>` profiles, and visible focus states.
- Every page has its own title, description, canonical URL, and Open Graph and Twitter metadata.
- Product, insight and legal pages are statically generated with `generateStaticParams`; unknown slugs return 404.
- `sitemap.xml` and `robots.txt` are generated.

---

## Known limitations

- **Forms are not connected to a backend.** Enquiry and newsletter forms validate input and show a demonstration confirmation only.
- **No team photos:** leadership and research cards are intentionally text-only.
- **Photography is illustrative:** a small set of generated lab images is reused across pages.
- **Social links are placeholders** and are not rendered as links.
- **Contact details are fictional:** emails use the reserved `.example` domain and phone numbers use ranges reserved for fiction.
- **Homepage map:** the original homepage map component is kept as designed, including its own hard-coded pin positions and locations, which differ from the `/about` map data.
- **Logo artwork:** only the "NC+" symbol is used, because the source logo image reads "NovaCare".

---

## Deployment

The site is hosted on Netlify. `netlify.toml` runs `npm run build` with the Next.js runtime plugin (`@netlify/plugin-nextjs`).

---

Engineering Digital Excellence for Life Sciences · Crafted in India by **OrbitDevStudio**

---

## Recent changes

- Restored the original homepage Global Network map section.
- Leadership ("An international executive team") and research team ("The scientists behind our formulations") cards no longer show pictures.
- Fixed milestone timeline dots overlapping the year labels on the right-hand column.
- Global Presence in the navbar is now highlighted (instead of Company) when viewing that section.
- OrbitDevStudio credit now links to https://orbit-dev-studio.vercel.app/.
