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
| `/` | Home: hero ("Engineering the Future of Pharmaceutical Science.", R&D overview card and a stats bar), quality frameworks, about preview, product categories, why NovaCure, the original global network map (offices / supply network toggle), R&D process, stats, partner testimonials, insights, and an enquiry section. |
| `/about` | Overview, company story (2008 to today), mission and vision, 6 core values, leadership team (8 text-only profile cards that open a detail dialog), milestones 2008–2026, 4 facilities in India, and the global network map (the same map component as the homepage). |
| `/products` | Catalogue of 23 products in 7 categories. Search, filters for category, dosage form and therapeutic area (with counts), sorting, removable filter chips, and `?category=` deep links. |
| `/products/[slug]` | Product overview, identification table, packaging and storage, documentation (downloadable PDF datasheet), related products, and an enquiry form pre-filled with the product. |
| `/datasheets/[slug].pdf` | A real, generated PDF datasheet for every product, marked as a demonstration document. |
| `/research` | R&D overview, 5 capability areas (tabs), 7 therapeutic areas, a 7-stage development lifecycle, an illustrative pipeline of 7 programmes (stated as not clinical trials), and the research team. |
| `/manufacturing` | Dosage-form capabilities, 6 infrastructure areas, an 8-step process flow, quality philosophy and 10 quality-system elements, a testing table, and a section that explains certifications and standards honestly. |
| `/insights`, `/insights/[slug]` | Four articles with author, date and read time. |
| `/contact` | Enquiry form (pre-filled from `?product=` and `?topic=`), next steps, a pharmacovigilance notice, offices and facilities. |
| `/legal/[slug]` | Demonstration disclaimer, privacy policy, terms of use, pharmacovigilance. |
| `sitemap.xml`, `robots.txt` | Generated from the data files. |

Navigation: Home, Company, Products, Research, Manufacturing, Global Presence, Insights, plus a Contact Us button. Desktop dropdowns open on hover and keyboard focus. The active page is highlighted; on `/about`, Global Presence takes over from Company while the map section is on screen. On mobile, a full-screen menu with numbered links and accordions closes on Esc and locks page scrolling.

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
    ├── sections/             # Homepage sections (Hero + HeroArt: molecules, DNA helix, waves, orbit ring)
    ├── products/             # ProductCatalogue, ProductCard, ProductPack (SVG packs), CatalogueWithParams
    ├── forms/                # EnquiryForm, ContactFormWithParams
    ├── about/                # Timeline (scroll-driven milestone line)
    ├── people/               # PeopleGrid with profile dialogs
    ├── research/             # CapabilityTabs, PipelineChart
    ├── providers/            # MotionProvider (reduced-motion support)
    └── ui/                   # Button, ButtonLink, Container, PageHero, SectionHeading, Breadcrumbs,
                              # Reveal, RevealImage, Stagger, CountUp, AnimatedHeadline, DrawLine,
                              # Gradient, Eyebrow, ArrowLink, MoleculeArt, HeroImage, Portrait, DemoNotice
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
| `blue-2` | `#1677D8` | Middle stop of the brand gradient |
| `navy` | `#071B36` | Headings, dark sections, footer |
| `navy-deep` | `#04101F` | Footer base |
| `ink` | `#142B45` | Body text |

- **Brand gradient:** `#0A66C2 → #1677D8 → #0D9488`, used selectively on key heading phrases (`<Gradient>`), primary CTAs (`variant="gradient"`) and accents. `text-gradient-light` is the lighter version for dark backgrounds.
- **Neutrals:** Tailwind `slate`. Dark sections use the `bg-navy-glow` background (navy with soft blue and teal glows).
- **Therapeutic-area accents:** each area has one colour, used on product packs, cards and tags (`areaColors` in `ProductPack.tsx`).
- **Notices:** amber for demonstration and safety notices.

### Typography, shape and motion

- **Type:** Inter. Large editorial headings (`tracking-[-0.03em]`, balanced wrapping), numbered eyebrows (`<Eyebrow index="01">`) and pretty-wrapped body text.
- **Shape:** `rounded-full` buttons and pills, 28–40px radius cards, `max-w-7xl` container.
- **Motion (Framer Motion):** line-by-line hero headline (`AnimatedHeadline`), staggered hero content (`Stagger`), scroll reveals (`Reveal`: up, fade, left, right, scale, clip), image clip-path reveals with optional parallax (`RevealImage`), count-up statistics (`CountUp`), drawn connector lines (`DrawLine`), the scroll-progress milestone timeline, the research stepper and the animated product grid. Everything respects the reduced-motion setting, and count-ups render their final values on the server.
- **Utilities in `globals.css`:** `text-gradient`, `text-gradient-light`, `bg-brand-gradient`, `bg-navy-glow`, `bg-sky-wash`, `fade-radial`, `fade-bottom` (Tailwind `@utility`, so they work with variants), the `.gradient-ring` hover hairline, plus the earlier `.glass`, `.glass-panel(-dark)`, `.bg-dot-grid(-dark)` helpers and `scroll-padding-top` for the fixed header.
- **Backgrounds:** soft washes and glows only. The square grid-line pattern was removed site-wide; the faint dot pattern behind the original world map is kept.

### Homepage hero

- **Layout:** badge, three-line headline with "Pharmaceutical" in a lighter blue-to-teal gradient, subtitle and two buttons on the left; on the right, a lab photograph with a curved left edge, an R&D overview glass card and a tablets photo card; a full-width stats bar with icons below.
- **Data:** the R&D card counts (development stages, therapeutic areas, pipeline programmes) are read from `src/data/research.ts`; the stats bar uses `companyStats` from `src/data/company.ts`.
- **Artwork (`sections/HeroArt.tsx`):** SVG ball-and-stick molecules, a generated DNA helix, layered bottom waves and a tilted orbit ring whose lower arc passes in front of the photograph. All decorative and `aria-hidden`.
- **Motion:** headline lines rise in, the photograph wipes in from the right, the orbit ring draws itself, its dots pulse, and the molecules and helix float gently. Stats count up. Floating and pulsing stop under reduced motion.
- **Mobile:** text, buttons, image group and stats stack in order; the stats bar becomes rows, and the headline shrinks below 400px wide.

### Reusable components

- **`ButtonLink` / `Button`:** both use `buttonClasses()` from `button-styles.ts`. Variants: `primary`, `gradient`, `secondary`, `outline`, `glass`, `light`, `ghost-light`.
- **`PageHero`:** `image`, `dark` or `light` hero with breadcrumbs and an optional `aside` column.
- **`SectionHeading`:** eyebrow (with optional index), title and description, with alignment, tone and size options.
- **`Header`:** floating pill header that tightens on scroll, mega dropdowns with a feature panel, and a full-screen navy mobile menu.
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
- **Photography is illustrative:** most photos are from Unsplash (see credits below). Three lab and production images (`lab-scientists`, `research-analytical`, `filling-line`) are generated images and should be replaced with commissioned photography before real use.
- **"Discover Our Story" links to the About page.** The hero mockup showed "Watch Our Story", but there is no company video.
- **One photo repeats on the homepage:** `tablets-blue` is used in the hero tablets card and in the Tablets product-category card. A separate Unsplash photo by the same photographer was identified to replace it in the hero but has not been downloaded yet.
- **Social links are placeholders** and are not rendered as links.
- **Contact details are fictional:** emails use the reserved `.example` domain and phone numbers use ranges reserved for fiction.
- **Global map:** the original map component (`sections/WorldMap.tsx`) is used on the homepage and on `/about`, with its own hard-coded pin positions and locations.
- **Logo artwork:** only the "NC+" symbol is used, because the source logo image reads "NovaCare".

---

## Photo credits

Photos in `public/images/photos` are used under the [Unsplash License](https://unsplash.com/license). The list is also in `src/data/media.ts`.

| File | Subject | Photographer |
|------|---------|--------------|
| `blister-packs.webp` | Tablet blister packs | [Christine Sandu](https://unsplash.com/photos/jwWtZrm67VI) |
| `capsules.webp` | Capsules | [Thought Catalog](https://unsplash.com/photos/Q4eWnth5S74) |
| `softgels.webp` | Softgel capsules | [Karyna Panchenko](https://unsplash.com/photos/lrsUEoEaxWs) |
| `hq-facade.webp` | Glass office facade | [Fabian Kleiser](https://unsplash.com/photos/V5vF94h52r0) |
| `research-pipette.webp` | Scientist pipetting samples | [Julia Koblitz](https://unsplash.com/photos/RlOAwXt2fEA) |
| `bottling-line.webp` | Automated bottle line | [Waldemar Brandt](https://unsplash.com/photos/Xlc8HG_FB2k) |
| `microscope-qc.webp` | Microscope examination | [Bermix Studio](https://unsplash.com/photos/JlVqUaGW2A0) |
| `glass-tower.webp` | Glass office tower | [Behnam Norouzi](https://unsplash.com/photos/r-ADfzns0TA) |
| `tablets-blue.webp` | White tablets on blue | [Hal Gatewood](https://unsplash.com/photos/_jbClosDsD4) |
| `warehouse-racking.webp` | Warehouse racking | [CHUTTERSNAP](https://unsplash.com/photos/BNBA1h-NgdY) |

---

## Deployment

The site is hosted on Netlify. `netlify.toml` runs `npm run build` with the Next.js runtime plugin (`@netlify/plugin-nextjs`).

---

## Recent changes

### 2.1 follow-ups

- Restored the original homepage Global Network map section.
- Leadership ("An international executive team") and research team ("The scientists behind our formulations") cards no longer show pictures.
- Fixed milestone timeline dots overlapping the year labels on the right-hand column.
- Global Presence in the navbar is now highlighted (instead of Company) when viewing that section.
- OrbitDevStudio credit now links to https://orbit-dev-studio.vercel.app/.
- The `/about` "India at the centre, partners worldwide" section now uses the same map as the homepage; the separate PresenceMap component was removed.

### 2.2: Premium UI/UX overhaul

- **Design system:** navy/ink palette, a selective blue-to-teal gradient for key phrases, editorial headings with numbered eyebrows, and new section backgrounds (sky wash and navy glow).
- **Header and footer:** floating pill header with mega menus and a full-screen mobile menu; the footer now has a statement band, a newsletter card and a large wordmark. The OrbitDevStudio credit is unchanged.
- **Homepage:** animated hero with layered photography and a count-up stat row, a bento product grid, a sticky "Why NovaCure" section, a research stepper, a full-bleed statistics band, tabbed testimonials and a featured news layout.
- **About:** editorial overview, a scroll-progress milestone timeline, alternating facility showcases with parallax, and refined text-only team cards.
- **Products:** category pill rail, toolbar search and sort, an animated results grid, redesigned product cards and a document-style datasheet panel on product pages. Filters, search, sorting and PDFs work as before.
- **Research:** image-led capability tabs, a drawn lifecycle line and an animated, expandable pipeline chart.
- **Manufacturing:** image-led capability bento, infrastructure showcase, a two-row drawn process line, a navy quality section, a styled testing table and the three-column standards section (no certifications are claimed).
- **Insights:** cover-style featured article and an editorial index; articles have an overlapping hero image, an "In this article" index and a drop cap.
- **Contact, legal and 404:** hero with an office image and HQ card, framed enquiry form, office cards, a numbered legal reader and a new 404 page.
- **Imagery:** ten Unsplash photos replace repeated or unsuitable images; three generated images with garbled text were removed.

### 2.3: New homepage hero and refinements

- **Homepage hero:** rebuilt to the new mockup, with the "Engineering the Future of Pharmaceutical Science." headline, a curved lab photograph with an orbit ring, an R&D overview card, a tablets photo card, decorative molecules, DNA helix and waves, and an icon stats bar (see "Homepage hero" above).
- **Backgrounds:** removed the square grid-line pattern from all section, hero, card, header and footer backgrounds.
- **Product packs:** redrew the bottle illustrations for oral liquids and tablet/softgel bottles, with a neck and shoulders, ridged caps, labels that fit inside the bottle, and a graduated dosing cup.

---

Engineering Digital Excellence for Life Sciences · Crafted in India by **OrbitDevStudio**
