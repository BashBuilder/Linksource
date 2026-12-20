# Existing Routes & Information Architecture — LinkSource Consultants

**Audit Date:** 2026-12-20  
**Source:** Live crawl + `https://www.linkconsult.biz/sitemap.xml` + `https://www.linkconsult.biz/robots.txt`

---

## 1. Complete Existing Route Inventory

| # | Live URL | HTTP Status | Canonical Role | Notes |
| :-: | :--- | :-: | :--- | :--- |
| 1 | `https://www.linkconsult.biz/` | `200 OK` | Home | Root landing page. Byte-for-byte identical to `/home`. |
| 2 | `https://www.linkconsult.biz/home` | `200 OK` | Home (Alias) | Linked as "Home" in `#mainNav` across all pages. Duplicate of `/`. |
| 3 | `https://www.linkconsult.biz/about_us` | `200 OK` | About Us | Vision, Mission, Goal, Management Board, Advisory Board, full biographies. |
| 4 | `https://www.linkconsult.biz/products__services` | `200 OK` | Products & Services | Full list of 11 consulting & real estate services. Note double underscore `__`. |
| 5 | `https://www.linkconsult.biz/products__services/linksource_energy_efficiency_projects` | `200 OK` | Energy Efficiency Projects | Nested child page under Products & Services. BGE/Georgia Power overview + 15 MD & 4 GA projects. |
| 6 | `https://www.linkconsult.biz/contact_us` | `200 OK` | Contact Us | Enquiry form (`Customer Request Form`), embedded Google Map, office address & contact details. |

### System / Discovery Endpoints
- `https://www.linkconsult.biz/robots.txt` (`200 OK`, `Allow: *`, points to `http://linkconsult.biz/sitemap.xml`)
- `https://www.linkconsult.biz/sitemap.xml` (`200 OK`, lists exact 6 URLs above)

---

## 2. Existing Navigation Hierarchy

```text
Header Logo Banner (non-linked <h1><img>) + Contact vCard (mailto:admin@linkconsult.biz)
│
├── Home (/home)
├── About Us (/about_us)
├── Products & Services (/products__services)
│   └── LinkSource Energy Efficiency Projects (/products__services/linksource_energy_efficiency_projects)
└── Contact Us (/contact_us)
```

### Internal Cross-Links Found
- **Home (`#zC` CTA):** `contact` → `/contact_us`
- **Global Header & Footer:** `admin@linkconsult.biz` → `mailto:admin@linkconsult.biz`
- **Footer (external):** `Web Hosting by Turbify` → `https://www.turbify.com/hosting`
- **Contact Us (external, empty anchor):** `http://maps.yahoo.com/directions/?o=&d=420+E.+25th+STREET%2C+SUITE+2C%2B%2BBaltimore%2BMD%2B21218&mag=3`

---

## 3. Recommended Next.js Route Mapping & Redirect Strategy

To deliver modern, clean URLs while preserving 100% backwards compatibility with existing bookmarks, external links, and search engine indexing:

| Page | Next.js Canonical Route | Legacy Route(s) Handled (`308` Permanent Redirect in `next.config.ts`) |
| :--- | :--- | :--- |
| Home | `/` | `/home` → `/` |
| About Us | `/about` | `/about_us` → `/about` |
| Products & Services | `/services` | `/products__services` → `/services` |
| Energy Efficiency Projects | `/services/energy-efficiency-projects` | `/products__services/linksource_energy_efficiency_projects` → `/services/energy-efficiency-projects` |
| Contact Us | `/contact` | `/contact_us` → `/contact` |
| Contact Form API | `/api/contact` (`POST`) | Replaces legacy `raven.turbify.biz/yssemail` |
| Sitemap & Robots | `/sitemap.xml`, `/robots.txt` | Generated via Next.js App Router `sitemap.ts` & `robots.ts` |

### Navigation Structure Preservation
- Maintain the exact 4 top-level sections (**Home**, **About Us**, **Products & Services** with clear access to **LinkSource Energy Efficiency Projects**, and **Contact Us**).
- Add breadcrumb navigation on inner pages (especially `/services/energy-efficiency-projects`: `Home / Products & Services / LinkSource Energy Efficiency Projects`).
- Provide a dedicated mobile navigation drawer and accessible keyboard-navigable dropdown/sub-menu for **Products & Services**.
