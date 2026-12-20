# Project Task Tracker — LinkSource Consultants Website Revamp

**Stack:** Next.js (App Router, TypeScript, Tailwind CSS)  
**Authoritative Source:** `https://www.linkconsult.biz/`  
**Current Phase:** Task 02 Complete — Awaiting approval of `DESIGN_SYSTEM.md` to proceed to Task 03.

---

## Task Summary Overview

| Task | Name | Status | Acceptance Criteria Met |
| :--- | :--- | :--- | :---: |
| **TASK 01** | Reconnaissance and Content Audit | **Completed** | Yes |
| **TASK 02** | Brand and Design Strategy | **Completed** | Yes |
| **TASK 03** | Design System and Shared Components | Pending | No |
| **TASK 04** | Homepage Redesign | Pending | No |
| **TASK 05** | About Us Redesign | Pending | No |
| **TASK 06** | Products and Services Redesign | Pending | No |
| **TASK 07** | Energy Efficiency Projects Redesign | Pending | No |
| **TASK 08** | Contact Page and Functionality | Pending | No |
| **TASK 09** | Global Quality Assurance | Pending | No |

---

## Detailed Task Logs

### TASK 01 — Reconnaissance and Content Audit
- **Status:** Completed
- **Files Created:**
  - `PROJECT_AUDIT.md`
  - `CONTENT_INVENTORY.md`
  - `EXISTING_ROUTES.md`
  - `CONTENT_PRESERVATION_CHECKLIST.md`
  - `PROJECT_TASK_TRACKER.md`
- **Work Completed:**
  1. Inspected local workspace (`c:\Users\Delice\Desktop\dev\linksource`) — confirmed empty greenfield directory; verified Node `v26.13.0`, npm `11.20.0`, pnpm `12.16.1`, Python `3.12.10`.
  2. Crawled `https://www.linkconsult.biz/`, `robots.txt`, and `sitemap.xml` — confirmed all 6 live URLs (5 unique pages; `/` and `/home` are byte-for-byte identical).
  3. Captured and read full raw HTML of all pages, downloaded and visually inspected the existing header banner (`LinkSource.3115420.jpg`), and inspected `theme.css` and `turbify_ss_extensions_1675321208.js`.
  4. Extracted 100% of verbatim text, navigation structure, 3 leadership biographies, 11 services, 19 energy efficiency projects (15 MD + 4 GA), and all 6 contact form fields + hidden Turbify form submission details.
  5. Documented 21 flagged typos/encoding/factual anomalies for client review without silently altering original content.
- **Verification Performed:**
  - Confirmed HTTP `200 OK` on all 6 sitemap URLs.
  - Verified byte-for-byte identity of `/` and `/home` (`16,044` bytes).
  - Verified all 11 services and all 19 projects (15 MD + 4 GA) in `CONTENT_INVENTORY.md` against raw HTML.
  - Verified all 5 Task 01 deliverable files exist in the workspace root.
- **Outstanding Issues / Decisions Needed:**
  - Review of the 21 flagged text anomalies in `CONTENT_INVENTORY.md` Section 7 (e.g., `over one hundred and nine (101) clients`, truncated GA #2 phone number `(770) 374-748`, `Copyright 2015`, minor typos) — default policy is strict verbatim preservation unless approved for correction.
  - Contact form email delivery provider (e.g., SMTP / Resend) will need credentials configured in Task 08 since Turbify's `raven.turbify.biz/yssemail` endpoint cannot be used off Turbify hosting.
- **Acceptance Criteria Met:** Yes.

---

### TASK 02 — Brand and Design Strategy
- **Status:** Completed
- **Files Created/Modified:**
  - `DESIGN_SYSTEM.md` (created)
  - `PROJECT_TASK_TRACKER.md` (updated)
- **Work Completed:**
  1. Researched contemporary international consulting and advisory website patterns (editorial broadsheet hierarchy, serif/sans typography pairing, restrained tonal palettes, architectural whitespace).
  2. Evaluated LinkSource's existing brand heritage (`LinkSource.3115420.jpg` navy wordmark, crimson sphere, bridge motif, and `Convenience. Trust. Security` tagline) to craft a cohesive, non-generic corporate identity.
  3. Defined complete semantic colour tokens (WCAG 2.1 AA/AAA verified), typography scale (`Newsreader` + `Source Sans 3`), 8px spacing system, per-page editorial layout principles, navigation architecture, button/form interaction states, responsive breakpoints, and restrained motion guidelines.
- **Verification Performed:**
  - Verified all 10 required Task 02 design dimensions are documented in `DESIGN_SYSTEM.md`.
  - Audited palette and layout choices against anti-patterns (no SaaS card bloat, no fabricated portraits/project photos, no AI-template clichés).
- **Outstanding Issues:** None — awaiting user sign-off on design direction before bootstrapping Next.js in Task 03.
- **Acceptance Criteria Met:** Yes

### TASK 03 — Design System and Shared Components
- **Status:** Pending
- **Acceptance Criteria Met:** No

### TASK 04 — Homepage Redesign
- **Status:** Pending
- **Acceptance Criteria Met:** No

### TASK 05 — About Us Redesign
- **Status:** Pending
- **Acceptance Criteria Met:** No

### TASK 06 — Products and Services Redesign
- **Status:** Pending
- **Acceptance Criteria Met:** No

### TASK 07 — Energy Efficiency Projects Redesign
- **Status:** Pending
- **Acceptance Criteria Met:** No

### TASK 08 — Contact Page and Functionality
- **Status:** Pending
- **Acceptance Criteria Met:** No

### TASK 09 — Global Quality Assurance
- **Status:** Pending
- **Acceptance Criteria Met:** No
