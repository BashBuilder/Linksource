# Design System & Brand Strategy — LinkSource Consultants

**Version:** 1.0 (Task 02 Deliverable)  
**Target Stack:** Next.js (App Router, TypeScript, Tailwind CSS v4, `next/font/google`)  
**Scope:** Complete visual identity, typography, colour architecture, layout system, navigation, interactive patterns, responsive rules, and motion guidelines for `LinkSource Consultants LLC (LSC)`.

---

## 1. Brand Personality & Strategic Positioning

### 1.1 Who LinkSource Consultants Is
LinkSource Consultants LLC (LSC) is a Baltimore, Maryland–based international business, investment, real estate, recruitment, and energy management consultancy led by US- and Nigeria-based professionals and international legal advisors. It bridges markets between **the United States and Africa (including Nigeria and Ghana)** while serving commercial and residential utility ratepayers across **Maryland (BGE Service Provider)** and **Georgia (Georgia Power Trade Ally)**.

### 1.2 Brand Archetype & Tone
- **Institutional, Not Trendy:** Reads like an established transatlantic advisory firm and legal-commercial consultancy (comparable in editorial restraint to premier strategy and investment advisory houses), never like a SaaS startup or generic template.
- **Core Attributes:** Credible, Measured, Transatlantic, Substantive, Trustworthy.
- **Heritage Continuity:** Evolves—rather than abandons—LinkSource's existing visual equity from `LinkSource.3115420.jpg`:
  - Deep navy authority (`LINKSOURCE` wordmark).
  - Disciplined crimson-heritage accent (refined from the legacy red sphere/burgundy theme into a controlled institutional mark).
  - The architectural "bridge / link" metaphor (*"We Link Businesses & People With Opportunities"* and *"Convenience. Trust. Security"*).

### 1.3 Anti-Patterns Explicitly Rejected
- No SaaS card grids with uniform `rounded-2xl` corners and heavy drop shadows.
- No decorative gradients, glassmorphism, or dark-mode neon aesthetics.
- No AI-template clichés (tracked ALL-CAPS eyebrows above every heading, single-word italic headline highlights, middle-dot metadata strings, `→` appended to every button, or decorative `01 / 02 / 03` numbering on non-sequential content).
- No fabricated photography (no synthetic executive headshots, no fake client building photos, no stock handshakes).

---

## 2. Colour System

All colours are defined as semantic CSS custom properties in `globals.css` and mapped into Tailwind tokens. Every foreground/background pair is verified to meet or exceed **WCAG 2.1 AA** (`≥ 4.5:1` body text, `≥ 3:1` large text and UI components).

### 2.1 Core Palette Tokens

| Token | Hex | Role & Usage | Contrast Check |
| :--- | :--- | :--- | :--- |
| `--color-navy-950` | `#0A172B` | Deepest institutional navy (footer base, dark hero surface) | White text: `17.4:1` (AAA) |
| `--color-navy-900` | `#0F223D` | **Primary Brand Navy** (primary buttons, header wordmark, dark editorial bands) | White text: `14.6:1` (AAA) |
| `--color-navy-800` | `#1A355B` | Primary hover state, active accents on light surfaces | White text: `11.5:1` (AAA) |
| `--color-surface-canvas` | `#F8F7F4` | **Primary Page Canvas** (warm architectural alabaster, quieter than stark `#FFFFFF`) | Ink `#1B2430`: `14.2:1` (AAA) |
| `--color-surface-paper` | `#FFFFFF` | Elevated editorial panels, form inputs, structured tables | Ink `#1B2430`: `15.3:1` (AAA) |
| `--color-surface-stone` | `#EFECE6` | Subtle tonal band alternation (replaces heavy cards/shadows) | Ink `#1B2430`: `12.9:1` (AAA) |
| `--color-ink-primary` | `#1B2430` | Primary body copy and headings on light surfaces | On `#F8F7F4`: `14.2:1` (AAA) |
| `--color-ink-secondary` | `#4A5568` | Secondary descriptions, metadata, form helper text | On `#F8F7F4`: `6.9:1` (AA+) |
| `--color-ink-muted` | `#636E7B` | Breadcrumbs, captions, quiet labels | On `#FFFFFF`: `5.1:1` (AA) |
| `--color-border-subtle` | `#DDD8CE` | Hairline `1px` structural dividers, table rules, input borders | Structural |
| `--color-border-strong` | `#B8B0A2` | Focused/hovered neutral borders | Structural |
| `--color-accent-bronze` | `#9A7B4F` | **Restrained Accent** (active nav underlines, key structural rules, subtle highlights) | Decorative / Large text on `#0A172B`: `4.6:1` |
| `--color-accent-bronze-dark` | `#7A5F38` | Text-safe bronze accent on light surfaces | On `#F8F7F4`: `5.4:1` (AA) |
| `--color-heritage-crimson` | `#8C1D2C` | **Heritage & Semantic Error** (subtle brand-mark accent, form validation errors, required `*`) | On `#FFFFFF`: `8.1:1` (AAA) |
| `--color-status-success` | `#1E5631` | Form submission confirmation state | On `#FFFFFF`: `8.6:1` (AAA) |

### 2.2 Colour Distribution Discipline
- **~80% Neutral Surfaces & Whitespace** (`#F8F7F4`, `#FFFFFF`, `#EFECE6`).
- **~15% Institutional Navy** (`#0F223D`, `#0A172B`) for structural anchors (hero/dark summary bands, footer, primary actions, headings).
- **~5% Restrained Accents** (`#9A7B4F` bronze for structural hairlines & active navigation states; `#8C1D2C` crimson strictly for brand mark heritage dot/bar and form validation).

---

## 3. Typography System

Loaded via `next/font/google` for automatic self-hosting, subsetting, and zero Cumulative Layout Shift (CLS).

### 3.1 Font Pairing
1. **Display & Editorial Headings — `Newsreader`** (`400`, `500`, `600`, plus italic for genuine emphasis/citations such as book titles):
   - An optical-size transitional serif built for financial journals and long-form editorial publishing. Conveys authority, permanence, and legal/consulting gravitas.
2. **Body, Navigation & Structured Data — `Source Sans 3`** (`400`, `500`, `600`, `700`):
   - Humanist sans-serif engineered for sustained reading of dense corporate prose (biographies, 11 full service descriptions, 19 project records) with crisp `font-variant-numeric: tabular-nums` for phone numbers, street addresses, and `$315,000.00` rebate metrics.

### 3.2 Type Scale & Measure

| Role | Font | Desktop Size | Mobile Size | Line Height | Weight | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | Newsreader | `clamp(2.5rem, 4.2vw, 3.75rem)` | `2.25rem` (36px) | `1.12` | `500` | `-0.02em` |
| **Page Title (`h1` inner)** | Newsreader | `clamp(2rem, 3.2vw, 2.875rem)` | `1.875rem` (30px) | `1.15` | `500` | `-0.015em` |
| **Section Heading (`h2`)** | Newsreader | `clamp(1.625rem, 2.2vw, 2.125rem)` | `1.5rem` (24px) | `1.22` | `500` | `-0.01em` |
| **Subsection / Service (`h3`)** | Newsreader | `1.375rem` (22px) | `1.25rem` (20px) | `1.3` | `500` | `-0.005em` |
| **Lead / Intro Paragraph** | Source Sans 3 | `1.25rem` (20px) | `1.125rem` (18px) | `1.6` | `400` | `0` |
| **Body Copy** | Source Sans 3 | `1.0625rem` (17px) | `1rem` (16px) | `1.7` | `400` | `0` |
| **Metadata / Table / Address** | Source Sans 3 | `0.9375rem` (15px) | `0.9375rem` (15px) | `1.55` | `400` / `600` | `0` (`tabular-nums`) |
| **Navigation & Buttons** | Source Sans 3 | `0.9375rem` (15px) | `0.9375rem` (15px) | `1.2` | `600` | `0.01em` |
| **Caption / Breadcrumb** | Source Sans 3 | `0.8125rem` (13px) | `0.8125rem` (13px) | `1.4` | `500` | `0.02em` |

### 3.3 Typographic Rules
- **Line Measure:** Constrain long-form prose (About Us biographies, Mission/Vision, Service descriptions) to **`62ch–72ch`** (`max-w-prose` / `680px`) so lengthy verbatim paragraphs read comfortably without fatigue.
- **Alignment:** Left-aligned across all body copy and headings (never justified text, which creates rivers on responsive viewports).
- **Case Discipline:** Sentence case or natural title case for headings and labels. Reserve uppercase strictly for genuine acronyms (`LLC`, `LSC`, `BGE`, `MD`, `GA`, `LL.M`, `Ph.D.`) or verbatim original headings where preserved.

---

## 4. Spacing & Layout System

### 4.1 Spacing Scale (8px Base Grid)
- **Micro:** `4px` (`0.25rem`), `8px` (`0.5rem`), `12px` (`0.75rem`) — label-to-input gaps, icon spacing.
- **Component:** `16px` (`1rem`), `24px` (`1.5rem`), `32px` (`2rem`) — internal panel padding, paragraph spacing.
- **Section:** `64px` (`4rem`) mobile → `96px` (`6rem`) desktop — vertical separation between major page bands.
- **Container Max Width:** `1240px` (`max-w-[1240px]`), centered with `20px` mobile / `32px` tablet / `48px` desktop horizontal gutters.

### 4.2 Editorial Grid Principles (Preventing Identical Page Layouts)
Each page uses a distinct layout composition tailored to its content while sharing the same 12-column grid and hairline rhythm:

- **Homepage (`/`):** Full-bleed architectural bridge hero background (`/images/hero-bridge.jpg`) with layered institutional navy gradient scrim (`#0A172B` / `#0F223D`) ensuring WCAG AAA foreground legibility, followed by a crisp horizontal institutional overview band, a 2-column split for LinkSource's two core divisions (*Human Resources & Recruitment Solutions* and *Business, Real Estate & Full Energy Services*), a structured practice-area preview linking to Services & Energy Efficiency Projects, and a dark navy contact band.
- **About Us (`/about`):** Clean editorial header, a 3-column hairline-divided Vision / Mission / Goal institutional charter strip (stacking cleanly on mobile), and a **4-col sticky index / 8-col editorial dossier** layout for *The Management Board* and *The Advisory Board* with typographic monogram plates (no fake portraits) and generous leading for full verbatim biographies.
- **Products & Services (`/services`):** Sticky left quick-jump category index (desktop) + right-hand structured service ledger organizing the 11 verbatim services into 4 logical corporate practice groups (*Advisory & Investment*, *Trade, Procurement & Market Access*, *Energy Management & Real Estate*, *Legal, Risk & Language Support*) with zero shortened text, plus a dedicated callout linking to *LinkSource Energy Efficiency Projects*.
- **Energy Efficiency Projects (`/services/energy-efficiency-projects`):** Executive summary header with the real BGE / Georgia Power achievement metrics (`May 2015`, `over one hundred and nine (101) clients`, `over $315,000.00` in rebates), followed by an interactive **State Filter (`All (19)`, `Maryland (15)`, `Georgia (4)`) + instant search/filter** over a clean, scannable tabular/ledger project directory where every client name, contact person (`c/o`), full street address, and phone number is preserved verbatim and clickable (`tel:`).
- **Contact Us (`/contact`):** 2-column asymmetric split — 5 cols direct corporate contact directory (address, phone, email, office location map & directions link) paired with 7 cols refined enquiry form (`First Name`, `Last Name`, `Email`, `Mobile Phone`, `Company`, `Comments`, `Submit`, `Reset`) with clear inline validation and honest delivery feedback.

---

## 5. Image & Visual Storytelling Direction

1. **Brand Mark (Custom SVG):** A crisp, architectural vector monogram/emblem representing a stylized bridge span / interlocking link in Institutional Navy (`#0F223D`) with a single subtle Heritage Crimson (`#8C1D2C`) focal node, paired with `LinkSource Consultants` in Newsreader + Source Sans 3. Scales cleanly at every DPI and replaces the low-resolution 2015 JPEG banner.
2. **Editorial Photography (Restrained & Art-Directed):**
   - **Subjects:** Calm, architectural photography of international commercial districts, suspension bridge infrastructure (nodding to Baltimore & transatlantic connection), modern commercial building lighting/energy infrastructure.
   - **Treatment:** Natural lighting, restrained cool-navy and warm-stone tonal harmony, crisp `2px`–`4px` corners, zero cheesy stock smiles or handshakes.
   - **Performance:** Served locally via `next/image` with explicit dimensions, `priority` on the hero LCP image only, and proper `alt` descriptions.
3. **Strict Integrity Rule:** Zero invented executive portraits on About Us; zero invented client facility photos on Energy Efficiency Projects.

---

## 6. Navigation Style & Information Architecture

### 6.1 Desktop Header
- **Top Utility Bar (subtle, single line on `#0A172B`):** Displays Baltimore office phone (`4434738288`), email (`admin@linkconsult.biz`), and the brand heritage tagline `Convenience. Trust. Security`.
- **Main Header Bar (`#FFFFFF` / `#F8F7F4` with `1px` bottom hairline `#DDD8CE`, sticky on scroll):**
  - Left: LinkSource Consultants custom SVG brand mark + wordmark (links to `/`).
  - Right: 4 top-level items matching the audited IA:
    1. `Home` (`/`)
    2. `About Us` (`/about`)
    3. `Products & Services` (`/services`) — with accessible click + hover dropdown revealing `All Products & Services` (`/services`) and `LinkSource Energy Efficiency Projects` (`/services/energy-efficiency-projects`).
    4. `Contact Us` (`/contact`) — styled as a quiet nav item or crisp bordered primary link.
- **Active State:** Crisp `2px` bottom rule in `--color-accent-bronze` (`#9A7B4F`) + navy text (`#0F223D`).

### 6.2 Mobile Navigation
- Clean hamburger button (`44×44px` minimum touch target, `aria-expanded`, `aria-controls`).
- Full-height slide-over drawer from the right with backdrop dim, Escape-key dismissal, focus management, direct links to all 5 pages (with *LinkSource Energy Efficiency Projects* clearly indented under *Products & Services*), plus clickable phone and email links at the bottom.

### 6.3 Breadcrumbs & Footer
- **Breadcrumbs:** Placed at the top of all inner pages (e.g., `Home / Products & Services / LinkSource Energy Efficiency Projects`), using semantic `<nav aria-label="Breadcrumb">` with `aria-current="page"`.
- **Footer (`#0A172B`):** Structured 3-column architectural layout: (1) Brand mark, tagline (*We Link Businesses & People With Opportunities*), and Baltimore headquarters address; (2) Site navigation links covering all 5 pages; (3) Direct contact (`ph: 4434738288`, `admin@linkconsult.biz`, link to Contact Us). Bottom bar holds the preserved copyright notice.

---

## 7. Buttons, Inputs & Interactive States

- **Border Radius:** Crisp `2px` (`rounded-[2px]`) for buttons and inputs, `4px` (`rounded-[4px]`) max for larger panels — communicating architectural precision rather than playful software UI.
- **Primary Button:** Solid `--color-navy-900` (`#0F223D`) background, `#FFFFFF` text, `min-height: 44px`, horizontal padding `24px`. Hover: `--color-navy-800` (`#1A355B`). Active: `scale(0.98)` (excluded when `:disabled`).
- **Secondary Button:** Transparent background, `1px solid #0F223D` border, `#0F223D` text. Hover: subtle `#0F223D` tint (`rgba(15, 34, 61, 0.06)`).
- **Text / Inline Links:** Underlined with `1px` bronze or navy offset (`underline-offset-4`), shifting cleanly on hover.
- **Form Inputs:** Always paired with visible `<label>` above the field (never placeholder-only), `44px+` height, `1px solid #B8B0A2` border, `#FFFFFF` background, clear `2px solid #0F223D` focus ring (`outline-offset-2`), and inline error text in `--color-heritage-crimson` (`#8C1D2C`) linked via `aria-describedby` + `aria-invalid`.
- **Focus Visibility:** Consistent `:focus-visible` ring (`2px solid #9A7B4F` on dark surfaces, `2px solid #0F223D` on light surfaces) on every interactive element.

---

## 8. Responsive Design Principles

- **Mobile-First Breakpoints (Tailwind standard):**
  - Base: `< 640px` (single column, `20px` gutters, stacked hero, touch targets `≥ 44×44px`).
  - `sm` (`640px`): Two-column form fields (`First Name` / `Last Name`), improved metadata rows.
  - `md` (`768px`): Tablet multi-column grids, expanded header contact info.
  - `lg` (`1024px`): Full desktop navigation with dropdown, asymmetric 12-column editorial splits, sticky side indexes on About Us & Services.
  - `xl` (`1280px`): Max container width `1240px` with balanced margins.
- **Zero Horizontal Overflow:** Enforced via fluid typography (`clamp()`), `min-w-0` on grid/flex children, and responsive table/ledger stacking on mobile for the 19 Energy Efficiency Projects.

---

## 9. Animation & Motion Guidelines

Guided by restrained, purposeful motion principles:

1. **Animate Sparingly:** Motion answers user actions (dropdowns, mobile drawer, filter switches, form feedback) and provides at most one quiet entrance on initial page load. No repetitive scroll-triggered slide-ups on every paragraph or card.
2. **Exact Durations & Curves:**
   - Links, hover color/border changes, focus states: `150ms ease-out`.
   - Button press feedback: `scale(0.98)` over `150ms ease-out` (`:not(:disabled):active`).
   - Navigation dropdown: `200ms cubic-bezier(0.2, 0, 0, 1)` enter (`translateY(6px)` → `0`, `opacity: 0` → `1`), `150ms ease-out` exit.
   - Mobile navigation drawer: `320ms cubic-bezier(0.2, 0, 0, 1)` enter, `200ms ease-out` exit.
   - Hero/page-header load reveal: single subtle `opacity` + `8px` vertical settle over `350ms ease-out` (no blur gimmicks, no bounce).
3. **Performance Discipline:** Explicitly name `transition-property` (`color, background-color, border-color, opacity, transform`) — never `transition: all`. Animate only GPU-composited properties (`transform`, `opacity`) and colors.
4. **Reduced Motion Compliance:** Wrap all translational movement behind `@media (prefers-reduced-motion: no-preference)` and fall back to instant or gentle opacity transitions when `prefers-reduced-motion: reduce` is active.
