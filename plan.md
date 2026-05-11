# Clínica Veterinária Dr. Vieira Lopes — Build Plan

Single-page veterinary clinic landing page with hero, services grid, team profiles, contact panels, and footer, built on React Router 7 framework mode.

## Stack

Stack is locked to the starter template: React Router 7.14 (framework mode, SSR enabled), React 19 + ReactDOM 19, TypeScript 5.9 (strict), Tailwind CSS 4.2 via `@tailwindcss/vite`, Vite 8, Node 20. No deviations required — the design is a static single-page layout with no dynamic data fetching.

## Reference website

Live site: <https://www.vieiralopesvet.pt/>

The live site is the authoritative fallback for any logo, copy, contact details, social links, hero photography, or other content that the design.md / extracted assets / crawled pages don't already cover — fetch the URL and inspect it before marking something TODO.

## Setup

```bash
cd clinica-veterinaria
npm install
npm run dev
```

Template scripts:
- `dev` — Vite dev server with HMR.
- `build` — production build under `./build/`.
- `start` — serves the production build.
- `typecheck` — regenerates route types then runs `tsc`.

## Folder layout

Only files added or modified beyond the starter template:

```
app/app.css                        — modified: add @theme tokens (colors, fonts, radii, shadows)
app/root.tsx                       — modified: add Inter font link in links export, lang="en"

app/components/logo.tsx            — clinic logo image component
app/components/button.tsx          — reusable primary / secondary / outline button
app/components/nav-link.tsx        — single nav anchor with active underline indicator
app/components/service-card.tsx    — service card (icon, title, description)
app/components/team-card.tsx       — team member card (photo, name, role, bio, button)
app/components/why-choose-item.tsx — checkmark + text row for "Why Choose Us"

app/sections/header.tsx            — top nav bar: logo, links, emergency button, lang selector
app/sections/hero.tsx              — hero: background photo, headline, CTAs, feature row
app/sections/emergency-banner.tsx  — 24/7 emergency callout panel
app/sections/services.tsx          — services section with 6-card grid
app/sections/why-choose-us.tsx     — value props with stethoscope photo, checkmarks, dog photo
app/sections/team.tsx              — team section with 2 member cards
app/sections/contact-panels.tsx    — dual-panel: contact info + booking CTA
app/sections/footer.tsx            — multi-column footer with social icons

app/data/nav.ts                    — navigation links, emergency phone
app/data/hero.ts                   — hero headline, subheadline, features, heart icon path
app/data/services.ts               — service cards content (6 items)
app/data/why-choose-us.ts          — value proposition heading + 5 list items
app/data/team.ts                   — team member profiles (2 members)
app/data/contact.ts                — phone, email, address, emergency banner copy, contact panel copy, booking panel copy
app/data/footer.ts                 — footer column links, social URLs, copyright, tagline
```

## Design tokens

Additions to `app/app.css` inside `@theme { ... }` (replacing any existing defaults):

```css
@import "tailwindcss";

@theme {
  --font-sans: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    Roboto, sans-serif;

  --color-primary: #0A7A67;
  --color-primary-hover: #086052;
  --color-text-main: #102A24;
  --color-text-muted: #4B635F;
  --color-bg-main: #FFFFFF;
  --color-bg-muted: #F3F7F6;
  --color-border-light: #E0EAE8;

  --radius-card: 0.5rem;
  --radius-button: 9999px;
  --radius-panel: 1rem;

  --shadow-card: 0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06);
}
```

Add Google Fonts link in `app/root.tsx` `links` export:
```ts
{ rel: "preconnect", href: "https://fonts.googleapis.com" },
{ rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" },
```

## Copy and content data

All body copy is sourced from the crawled website pages and the design mockup. Each subsection maps to one `app/data/*.ts` file.

### `app/data/nav.ts`

```ts
export type NavItem = { label: string; href: string; active?: boolean };

export const navItems: NavItem[] = [
  { label: "Home", href: "#home", active: true },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pet Care", href: "#pet-care" },
  { label: "Emergency", href: "#emergency" },
  { label: "Meet the Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export const emergencyPhone = "214 844 066";
```

### `app/data/hero.ts`

```ts
export type HeroFeature = { icon: string; title: string; description: string };

export const heroHeadline = "Compassionate care for every life.";
export const heroHeartIcon = "/images/icons/clinic-interface-and-feature-icons-7-animal-heart.svg";
export const heroSubheadline =
  "Your trusted veterinary clinic in Cascais, combining experience, technology and a genuine love for animals.";

export const heroFeatures: HeroFeature[] = [
  { icon: "/images/icons/clinic-interface-and-feature-icons-4-twenty-four-hours.svg", title: "24h Service", description: "Round the clock care" },
  { icon: "/images/icons/clinic-interface-and-feature-icons-5-doctor-profile.svg", title: "Experienced Team", description: "Qualified veterinary surgeons" },
  { icon: "/images/icons/clinic-interface-and-feature-icons-6-laboratory-microscope.svg", title: "Advanced Diagnostics", description: "Modern medical equipment" },
  { icon: "/images/icons/clinic-interface-and-feature-icons-7-animal-heart.svg", title: "Genuine Love", description: "Compassionate animal care" },
];
```

### `app/data/services.ts`

```ts
export type ServiceItem = { icon: string; title: string; description: string };

export const servicesLabel = "WHAT WE DO";
export const servicesHeading = "Comprehensive Veterinary Services";
export const servicesSubheading =
  "From routine care to advanced diagnostics, we're here for every stage of your pet's life.";

export const services: ServiceItem[] = [
  { icon: "/images/icons/clinic-interface-and-feature-icons-9-heartbeat-pulse.svg", title: "Medicine", description: "General health consultations and ongoing medical care for your companion." },
  { icon: "/images/icons/clinic-interface-and-feature-icons-10-surgical-scalpel.svg", title: "Surgery", description: "Specialised small animal surgical procedures performed with precision." },
  { icon: "/images/icons/clinic-interface-and-feature-icons-11-pet-paw.svg", title: "Exotic Animals", description: "Dedicated care for exotic and non-traditional companion species." },
  { icon: "/images/icons/clinic-interface-and-feature-icons-12-iv-drip.svg", title: "Emergency", description: "24-hour permanent emergency service, including weekends and holidays." },
  { icon: "/images/icons/clinic-interface-and-feature-icons-13-home-location.svg", title: "Home Visits", description: "In-home veterinary care for patients who cannot travel." },
  { icon: "/images/icons/clinic-interface-and-feature-icons-14-medical-stethoscope.svg", title: "Diagnostics", description: "Ultrasound, electrocardiography and laboratory examinations." },
];
```

### `app/data/why-choose-us.ts`

```ts
export const whyChooseHeading = "Why pet parents choose us";

export const whyChooseItems: string[] = [
  "Over 30 years of trusted veterinary care since 1989",
  "24h emergency service, every day of the year",
  "Experienced clinical director with international training",
  "Comprehensive diagnostics and modern medical equipment",
  "Genuine compassion for every animal we treat",
];
```

### `app/data/team.ts`

```ts
export type TeamMember = { photo: string; name: string; role: string; bio: string };

export const teamLabel = "MEET OUR TEAM";
export const teamHeading = "Experienced. Dedicated. Here for them.";

export const teamMembers: TeamMember[] = [
  {
    photo: "/images/team-joaquim.jpg",
    name: "Joaquim José Vieira Lopes",
    role: "Veterinary Surgeon · Clinical Director",
    bio: "Graduated in 1981, with residency training at the University of California, Davis in Small Animal Surgery. Founded the clinic in 1989 and has been caring for pets in Cascais ever since.",
  },
  {
    photo: "/images/team-joao.jpg",
    name: "João Vieira Lopes",
    role: "Veterinary Surgeon",
    bio: "A dedicated veterinary surgeon continuing the family tradition of excellence in animal care, with expertise in modern diagnostic and treatment techniques.",
  },
];
```

### `app/data/contact.ts`

```ts
export const contactInfo = {
  phone: "214 844 066",
  emergencyPhone: "964 015 950",
  email: "clinicavet@vieiralopes.com",
  address: ["R. José Florindo 681 B", "2750-401 Cascais, Portugal"],
  website: "vieiralopesvet.pt",
};

export const emergencyBanner = {
  heading: "24/7 Emergency Service",
  description: "We're here for your pet, every hour of every day.",
  buttonText: "View Emergency Info",
};

export const contactPanel = {
  tagline: "We're here for you",
  taglineDescription: "Have a question or need to book an appointment? Our team is ready to help.",
  phoneLabel: "24/7 Emergency",
  emailLabel: "We reply as soon as possible",
};

export const bookingPanel = {
  heading: "Book an appointment",
  description: "Quick and easy online booking.",
  buttonText: "Book Now",
};
```

### `app/data/footer.ts`

```ts
export type FooterLink = { label: string; href: string };

export const footerQuickLinks: FooterLink[] = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pet Care", href: "#pet-care" },
  { label: "Emergency", href: "#emergency" },
  { label: "Contact", href: "#contact" },
];

export const footerServiceLinks: FooterLink[] = [
  { label: "Medicine", href: "#services" },
  { label: "Surgery", href: "#services" },
  { label: "Exotic Animals", href: "#services" },
  { label: "Diagnostics", href: "#services" },
  { label: "Home Visits", href: "#services" },
];

export const footerEmergency = {
  heading: "24h Emergency",
  description: "We're here when your pet needs us most.",
  buttonText: "Call Now",
};

export const socialLinks = {
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  whatsapp: "https://wa.me/351214844066",
};

export const footerTagline = "Caring for your pet since 1989.";
export const copyrightText = "© 2024 Clínica Veterinária Dr. Vieira Lopes. All rights reserved.";
```

## Assets

All icon SVGs share the prefix `/images/icons/clinic-interface-and-feature-icons-`. The abbreviated `…-N-title.svg` notation below is for readability; use the full path in code (per § Copy and content data).

| asset_name | path | coverage | section | notes |
|---|---|---|---|---|
| Clinic Brand Logo | `/images/clinic-brand-logo-clean.png` | contained | Header left, Footer column 1 | Full wordmark with icon. Use clean PNG on white. |
| Phone Handset | `…-0-phone-handset.svg` | contained | Header emergency pill button | White fill on dark-green circle |
| Down Arrow | `…-1-down-arrow.svg` | contained | Header language selector | Thin grey stroke |
| Calendar Schedule | `…-2-calendar-schedule.svg` | contained | Hero "Book an Appointment" button | White stroke on primary button |
| Contact Phone | `…-3-contact-phone.svg` | contained | Hero "Call Us" button | Green stroke on white button |
| Twenty Four Hours | `…-4-twenty-four-hours.svg` | contained | Hero features row, slot 1 | — |
| Doctor Profile | `…-5-doctor-profile.svg` | contained | Hero features row, slot 2 | — |
| Laboratory Microscope | `…-6-laboratory-microscope.svg` | contained | Hero features row, slot 3 | — |
| Animal Heart | `…-7-animal-heart.svg` | contained | Hero features row slot 4 + inline at end of headline | Render inline as `w-6 h-6` next to headline text |
| 24h Service | `…-8-24h-service.svg` | contained | Emergency banner left badge | White fill on primary circle |
| Heartbeat Pulse | `…-9-heartbeat-pulse.svg` | contained | Services card: Medicine | — |
| Surgical Scalpel | `…-10-surgical-scalpel.svg` | contained | Services card: Surgery | — |
| Pet Paw | `…-11-pet-paw.svg` | contained | Services card: Exotic Animals | — |
| IV Drip | `…-12-iv-drip.svg` | contained | Services card: Emergency | — |
| Home Location | `…-13-home-location.svg` | contained | Services card: Home Visits | — |
| Medical Stethoscope | `…-14-medical-stethoscope.svg` | contained | Services card: Diagnostics | — |
| Success Checkmark | `…-15-success-checkmark.svg` | contained | "Why Choose Us" list rows | White icon inside `bg-primary` circle |
| Paw Print | `…-16-paw-print.svg` | contained | Pre-footer left panel | Large white fill |
| Smartphone Device | `…-17-smartphone-device.svg` | contained | Pre-footer contact row 1 | White stroke on transparent circle |
| Email Envelope | `…-18-email-envelope.svg` | contained | Pre-footer contact row 2 | White stroke |
| Location Pin | `…-19-location-pin.svg` | contained | Pre-footer contact row 3 | White stroke |
| Big Calendar | `…-20-big-calendar.svg` | contained | Pre-footer booking panel right | Large, light grey, decorative (opacity-20) |
| Instagram Logo | `…-21-instagram-logo.svg` | contained | Footer social links | White icon on `bg-primary` circle |
| Facebook Logo | `…-22-facebook-logo.svg` | contained | Footer social links | White icon on `bg-primary` circle |
| WhatsApp Logo | `…-23-whatsapp-logo.svg` | contained | Footer social links | White icon on `bg-primary` circle |
| Vet & Cat Hero BG | `/images/veterinarian-and-cat-hero-background.png` | contained | Hero section right side / background | Left edge faded via gradient overlay to blend with text column |
| Stethoscope Photo | `/images/stethoscope-detail-photo.png` | contained | "Why Choose Us" section left | Cropped left, feathered fade into `bg-muted` on right edge |
| Dog Examination Photo | `/images/dog-examination-photo-mask.png` | contained | "Why Choose Us" section right | Circular crop, `rounded-full` + `overflow-hidden` |
| Team — Joaquim | `TODO: source asset` | — | Team section, left card portrait | Not extracted. Fetch from live site or use placeholder. |
| Team — João | `TODO: source asset` | — | Team section, right card portrait | Not extracted. Fetch from live site or use placeholder. |

## Component breakdown

| Component | Props (TS shape) | Section |
|---|---|---|
| `<Logo />` | `{ size?: "sm" \| "md" \| "lg" }` | Header, Footer |
| `<Button />` | `{ variant: "primary" \| "secondary" \| "outline"; icon?: string; children: ReactNode; href?: string; className?: string }` | Hero, Services, Emergency Banner, Contact Panels, Footer |
| `<NavLink />` | `{ item: NavItem }` | Header |
| `<ServiceCard />` | `{ item: ServiceItem }` | Services grid |
| `<TeamCard />` | `{ member: TeamMember }` | Team section |
| `<WhyChooseItem />` | `{ text: string; icon: string }` | Why Choose Us list |
| `<Header />` | — | Persistent top bar |
| `<Hero />` | — | Hero section |
| `<EmergencyBanner />` | — | Emergency strip |
| `<Services />` | — | Services section |
| `<WhyChooseUs />` | — | Value props section |
| `<Team />` | — | Team section |
| `<ContactPanels />` | — | Pre-footer dual panel |
| `<Footer />` | — | Footer |

## Build steps

**1. Design tokens & global styles** — Modify `app/app.css` `@theme` block per § Design tokens. Add Google Fonts `links` in `app/root.tsx` (see § Design tokens). Set `lang="en"` on `<html>`.

**2. Shared components** — Create `app/components/button.tsx` (three variants: `primary` = `bg-primary text-white`, `secondary` = `bg-white text-text-main border border-border-light`, `outline` = `bg-transparent border border-border-light text-text-main`; hover transitions to `bg-primary-hover` / `border-primary`). Create `app/components/logo.tsx` rendering `<img src="/images/clinic-brand-logo-clean.png" alt="Clínica Veterinária Dr. Vieira Lopes" />` with responsive sizing via `size` prop. Create `app/components/nav-link.tsx` — an `<a>` tag that applies `text-primary underline underline-offset-4` when `item.active` is true, otherwise `text-text-muted hover:text-text-main`. All components use Tailwind utility classes only.

**3. Header** — Create `app/sections/header.tsx`. Render a `<header>` element: sticky (`sticky top-0 z-50 bg-bg-main`), full-width with `max-w-7xl mx-auto` inner flex container. Left: `<Logo size="md" />`. Center-left: `<nav>` with `<NavLink />` for each item from `app/data/nav.ts`. Center-right: pill-shaped emergency button (`bg-primary rounded-button px-5 py-2`) containing phone icon (`…-0-phone-handset.svg`, white, `w-4`) stacked text — "24h Emergency" (small) above phone number (bold). Right: language selector (`border border-border-light rounded px-2 py-1` with "EN" + chevron icon). Data: `app/data/nav.ts`. Assets: logo clean PNG, phone handset SVG.

**4. Hero** — Create `app/sections/hero.tsx`. Two-column layout (`grid lg:grid-cols-2`). Left column: `<h1>` with `heroHeadline` (font-size `text-4xl lg:text-5xl`, `font-bold text-text-main`) followed by inline `<img>` of `heroHeartIcon` (`w-8 h-8 inline-block align-middle`). Subheadline (`text-text-muted italic text-lg`). Button row: `<Button variant="primary" icon="…-2-calendar-schedule.svg">Book an Appointment</Button>` and `<Button variant="secondary" icon="…-3-contact-phone.svg">Call Us</Button>`. Below buttons: four feature blocks in a row (`grid grid-cols-2 lg:grid-cols-4 gap-6`), each with icon + title + description from `heroFeatures`. Right column: background photo (`veterinarian-and-cat-hero-background.png`) as `object-cover` with a left-edge gradient overlay (`bg-gradient-to-r from-bg-main via-bg-main/60 to-transparent`). Data: `app/data/hero.ts`. Assets: hero BG photo, calendar, phone, and 4 feature icon SVGs.

**5. Emergency Banner** — Create `app/sections/emergency-banner.tsx`. Centered panel (`max-w-5xl mx-auto bg-bg-muted rounded-panel px-8 py-6`), flex row: left badge (white circle `w-14 h-14` with `bg-primary` ring, `24h` text in `text-primary font-bold`), center text block (`emergencyBanner.heading` bold `text-text-main`, `emergencyBanner.description` regular `text-text-muted`), right: `<Button variant="primary">View Emergency Info</Button>`. Data: `app/data/contact.ts` (`emergencyBanner`). Assets: `24h-service` SVG.

**6. Services** — Create `app/sections/services.tsx` + `app/components/service-card.tsx`. Section headers centered: `servicesLabel` (smallcaps `text-primary uppercase tracking-widest`), `servicesHeading` (`<h2> text-2xl lg:text-3xl font-bold text-text-main`), `servicesSubheading` (`text-text-muted`). Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6`. Each `<ServiceCard />`: white card with `shadow-card rounded-card p-6 text-center`, circular icon container (`w-16 h-16 rounded-full border-2 border-primary mx-auto` with icon `w-8`), bold `text-primary` title, `text-text-muted` description. "View All Services" `<Button variant="primary">` centered below grid. Data: `app/data/services.ts`.

**7. Why Choose Us** — Create `app/sections/why-choose-us.tsx` + `app/components/why-choose-item.tsx`. Full-width `bg-bg-muted py-16` section. Three-column layout (`grid lg:grid-cols-3 gap-8`): left — `<img>` of stethoscope photo with `object-cover` and right fade (`mask-image: linear-gradient(to right, black 60%, transparent)`); center — `<h2>` with `whyChooseHeading` (`text-2xl font-semibold text-text-main`), then 5 `<WhyChooseItem />` rows (each: `w-6 h-6 bg-primary rounded-full` wrapping white checkmark icon, adjacent `text-text-muted` text); right — dog photo in `w-64 h-64 rounded-full overflow-hidden mx-auto`. Data: `app/data/why-choose-us.ts`. Assets: stethoscope photo, dog photo, success-checkmark SVG.

**8. Team** — Create `app/sections/team.tsx` + `app/components/team-card.tsx`. Section headers: `teamLabel` (smallcaps, teal), `teamHeading` (`<h2>`). Grid: `grid md:grid-cols-2 gap-8`. Each `<TeamCard />`: white card with `shadow-card rounded-card overflow-hidden`. Flex row: left square portrait (`w-48 h-48 object-cover`), right text block (`p-6`) with name (`font-bold text-primary`), role (`text-text-muted text-sm`), bio paragraph (`text-text-muted`), "View Profile" `<Button variant="outline">`. Data: `app/data/team.ts`. Assets: TODO team photos.

**9. Contact Panels** — Create `app/sections/contact-panels.tsx`. Two panels side by side (`grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto`), both `rounded-panel`. Left panel (`bg-primary text-white p-8`): flex — left side large paw icon (`w-16`), "We're here for you" bold + description; right side three contact rows (phone, email, address) each with icon (`w-5` white stroke) + bold info + small label. Right panel (`bg-bg-muted p-8`): flex — left side `bookingPanel.heading` + description + `<Button variant="primary">Book Now</Button>`; right side decorative calendar icon (`opacity-20`, `w-32`). Data: `app/data/contact.ts`. Assets: paw-print, smartphone, email, location-pin, big-calendar SVGs.

**10. Footer** — Create `app/sections/footer.tsx`. `bg-bg-muted border-t border-border-light`. Inner `max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-12`. Column 1: `<Logo size="sm" />` + `footerTagline` + three social icon circles (`w-10 h-10 bg-primary rounded-full` with white icon SVG inside, `<a>` links). Column 2: "Quick Links" heading + `footerQuickLinks` list. Column 3: "Services" heading + `footerServiceLinks` list. Column 4: "Clinic Info" heading + address + phone + website from `app/data/contact.ts`. Column 5: "24h Emergency" heading (`text-primary font-bold`) + description + `<Button variant="outline">Call Now</Button>`. Bottom bar: `border-t border-border-light py-6 text-center text-text-muted text-sm` with `copyrightText`. Data: `app/data/footer.ts` + `app/data/contact.ts`.

**11. Page composition** — Modify `app/routes/home.tsx` to import and render all sections in order: `<Header />`, `<Hero />`, `<EmergencyBanner />`, `<Services />`, `<WhyChooseUs />`, `<Team />`, `<ContactPanels />`, `<Footer />`. Sections between header and footer wrap in `<main id="home">`. Section elements get matching `id` attributes for anchor navigation (`id="services"`, `id="team"`, `id="contact"`, etc.).

## Interactivity

- **Sticky header**: `sticky top-0 z-50` keeps nav visible on scroll.
- **Active nav underline**: "Home" link shows `text-primary` underline via `active` flag in data.
- **Button hover**: Primary buttons transition `bg-primary` → `bg-primary-hover` (`transition-colors duration-200`). Outline buttons transition border to `border-primary`.
- **Smooth scroll**: Add `scroll-behavior: smooth` to `html` in `app.css`.

No other interactive behaviors — the design is a static single-page layout.

## Responsive behavior

| Breakpoint | Behavior |
|---|---|
| `xl` (≥1280px) | Full desktop layout. Services grid `grid-cols-6`. All panels side-by-side. |
| `lg` (≥1024px) | Services grid `grid-cols-3`. Hero features `grid-cols-4`. Contact panels side-by-side. Footer 5 columns. |
| `md` (≥768px) | Header collapses to hamburger + mobile drawer. Hero features `grid-cols-2`. Services `grid-cols-2`. Team cards `grid-cols-2`. Contact panels stack vertically. Footer 3 columns. |
| `sm` (<768px) | Hero stacks vertically (text above photo, or photo as bg). Features `grid-cols-1`. Services `grid-cols-1`. Team cards stack. Contact panels stack. Footer 2 columns. |

## Accessibility

- Every `<img>` must have a descriptive `alt` attribute matching the `asset_name` from § Assets. Decorative icons get `alt="" role="presentation"`.
- Heading order: one `<h1>` (hero headline), `<h2>` per section (Services, Why Choose Us, Team, Contact), `<h3>` for card titles. No skipped levels.
- Landmarks: `<header>`, `<main>`, `<footer>`, `<nav>`. Each section wrapped in `<section>`.
- `:focus-visible` on all `<a>` and `<button>`: `ring-2 ring-primary ring-offset-2`.
- Contrast minima: `text-text-main` on `bg-bg-main` ≥ 4.5:1. `text-text-muted` on `bg-bg-main` ≥ 4.5:1. `text-white` on `bg-primary` ≥ 4.5:1. Verify with tooling.

## Verification

- [ ] Visual diff each section against the mockup image.
- [ ] Every `/images/<file>` and `/images/icons/<file>` referenced in JSX resolves (no 404s).
- [ ] `npm run typecheck` passes with zero errors.
- [ ] `npm run build` succeeds and `./build/server/index.js` exists.
- [ ] Mobile at 375px: no horizontal overflow, text readable, buttons tappable.
- [ ] Tablet at 768px: grids collapse correctly, no overlapping.
- [ ] Keyboard tab order flows logically: nav → hero buttons → sections → footer.

## Open questions

- **Team member photos**: Neither portrait was extracted. Source from <https://www.vieiralopesvet.pt/> or provide a placeholder. Mark `TODO` in code until resolved.
- **Logo standalone icon**: Extracted asset includes full wordmark. If an icon-only variant is needed (favicon, mobile nav), it must be cropped from the asset or sourced from the live site.