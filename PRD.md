# NoFly Regions — PRD

> Short Title: Live Tracker for No-Fly Zones and Airspace Closures
> Last Updated: 2026-04-14

---

## Overview

NoFly Regions is a real-time airspace risk intelligence platform that tracks active no-fly zones, conflict-driven airspace closures, and NOTAM-style aviation restriction notices across the globe. As armed conflicts increasingly intersect with commercial aviation routes, pilots, airlines, travel planners, and aviation risk managers need a centralised, easy-to-read source that surfaces which airspaces are restricted, why, and for how long.

The platform maintains a structured database of airspace closures categorised by cause (active conflict, military exercise, drone threat, missile risk) and severity. Each closure entry includes the affected area, altitude bands, issuing authority, duration, and a risk narrative. Country-level pages aggregate all restrictions touching that nation's airspace and provide an aviation risk score, helping users make quick go/no-go decisions or understand exposure before booking flights.

NOTAM-style notices provide granular, operational-format entries that mirror the language aviation professionals are accustomed to, bridging the gap between raw NOTAM data (which requires a decoder and subscription) and plain-language summaries that non-specialists can act on. The site is optimised for both organic search and direct URL sharing, making it a useful tool to link to from aviation forums, travel blogs, and news articles.

---

## Target Users & Pain Points

| User Type | Pain Point | How This Solves It |
|---|---|---|
| Commercial airline / ops team | Needs to identify which airspaces are restricted due to conflict risk | Structured closure database with cause, duration, altitude bands, and authority |
| Private pilot / charter operator | NOTAMs are dense and hard to interpret; sources are scattered | Plain-language NOTAM summaries with severity ratings and map context |
| Travel planner / booker | Unsure which routes over conflict zones are safe | Country aviation risk pages showing current restrictions affecting that airspace |
| Travel journalist / blogger | No single readable source on airspace closures due to war | SEO-optimised pages per country and per closure with shareable URLs |
| Insurance underwriter | Needs documented closure history for aviation risk policies | Closure records with date ranges, issuing authority, and severity |
| Aviation safety researcher | Needs comparative data on conflict-driven airspace restrictions | JSON data model accessible via API, structured for analysis |

---

## Tech Stack

- Framework: Next.js 15 (App Router, SSG)
- Styling: Tailwind CSS
- i18n: next-intl (8 languages: en, ar, zh, ru, fr, de, es, uk)
- Data: JSON files in /public/data/ (airspace.json, notices.json)
- Map: react-simple-maps or Leaflet.js for closure area visualisation
- Ads: Adsterra + Google AdSense ca-pub-7098271335538021
- Deployment: Vercel free tier
- Domain: nofly-regions.vercel.app

---

## Pages & Routes

### `[locale]/` — Homepage
- Hero: "Active No-Fly Zones & Airspace Closures — Updated 2026"
- World map with highlighted closure zones (if map component used) or sortable closure table
- Active closures count badge ("Currently X active restrictions")
- Most critical closures highlighted (severity 8–10)
- Most recently added/updated closures feed
- Filter by: region, cause type, severity
- Language switcher

### `[locale]/closures/[id]/` — Closure Detail Page
- Closure title (e.g. "Ukraine Eastern Airspace — War Zone Restriction")
- Status badge: Active / Expired / Extended
- Affected area description (FIR, coordinates, or country/region reference)
- Altitude bands (e.g. "Surface to unlimited")
- Cause category: conflict, military exercise, drone threat, missile risk
- Issuing authority (ICAO FIR, national CAA, military authority)
- Effective date and expected end date (or "indefinite")
- Risk narrative: 1–2 paragraph plain-English explanation
- NOTAM-style formatted notice block (pre-formatted monospace)
- Severity score (1–10)
- Related closures (same country or same conflict)
- Country link back to countries/[slug]

### `[locale]/countries/[slug]/` — Country Aviation Risk Page
- Country name, flag, aviation risk score
- Active closures count for this country
- List of all closures affecting this country's airspace
- FIR (Flight Information Region) info if available
- Risk trend (improving / stable / deteriorating)
- Recent NOTAM-style notices for this country
- Links to related countries
- SEO title: "[Country] Airspace Restrictions & No-Fly Zone 2026 | NoFly Regions"

### `[locale]/about/` — About Page
- Platform purpose and scope
- How closures are identified and classified
- Relationship to official NOTAM systems (this is a secondary informational source, not a replacement)
- Disclaimer: always cross-reference with official aviation authorities before flight

### `[locale]/faq/` — FAQ Page
- What is a no-fly zone?
- How is this different from official NOTAMs?
- How often is data updated?
- What does severity 10 mean?
- Which countries currently have the highest aviation risk?

### `[locale]/privacy/` — Privacy Policy
- Cookie and ad network disclosures
- No flight booking or personal navigation data collected
- GDPR compliance

### `api/` — Internal API Routes
- `api/airspace` — returns airspace.json (all closures)
- `api/notices` — returns notices.json (NOTAM-style entries)
- Supports ?country= and ?status= query params

---

## Data Model

### `public/data/airspace.json`
```json
[
  {
    "id": "clos-0087",
    "title": "Ukraine War Zone — Eastern FIR Restriction",
    "country": "ukraine",
    "region": "Eastern Europe",
    "status": "active",
    "cause": "conflict",
    "severity": 10,
    "altitudeBands": "Surface to unlimited (SFC-UNL)",
    "affectedFIR": "UKBV (Kyiv FIR)",
    "issuingAuthority": "State Aviation Administration of Ukraine",
    "effectiveFrom": "2022-02-24",
    "effectiveTo": "indefinite",
    "lastUpdated": "2026-04-01",
    "riskNarrative": "Ukraine's entire airspace has been closed to commercial aviation since the Russian full-scale invasion on 24 February 2022. Active missile strikes, drone warfare, and air-to-air combat make operations at any altitude dangerous. The closure is expected to remain in place for the duration of active hostilities.",
    "notamText": "NOTAM UKBV/0001/22 STATNI SPRAVA UKRAINE AIRSPACE CLOSED DUE TO ARMED CONFLICT SFC-UNL ALL CIVIL FLIGHTS PROHIBITED",
    "relatedClosures": ["clos-0088", "clos-0012"]
  }
]
```

### `public/data/notices.json`
```json
[
  {
    "id": "ntm-0201",
    "closureId": "clos-0087",
    "country": "ukraine",
    "issueDate": "2026-04-01",
    "type": "renewal",
    "title": "Ukraine Airspace Closure — Monthly Renewal Notice",
    "notamFormatted": "UKBV/NOTAM/APR2026 — UKRAINE FIR CLOSURE EXTENDED INDEFINITELY. ALL CIVIL AVIATION PROHIBITED SFC-UNL. AUTH: UKRAINE STATE AVIATION ADMIN. EFFECTIVE: 2026-04-01 0000Z UNTIL FURTHER NOTICE.",
    "plainLanguage": "Ukraine's total airspace closure has been renewed for April 2026. No commercial or general aviation is permitted in Ukrainian airspace at any altitude until further notice.",
    "severity": 10,
    "status": "active"
  }
]
```

**Closure causes:** `conflict`, `military-exercise`, `drone-threat`, `missile-risk`, `nuclear-incident`, `natural-disaster`, `diplomatic-restriction`
**Status values:** `active`, `expired`, `extended`, `partial`, `monitoring`
**Severity scale:** 1–10 (1 = minor exercise, temporary; 10 = active war zone, unlimited)

---

## Milestones & Git Push Points

| Milestone | Description | Deliverable |
|---|---|---|
| M0 | Project scaffold | Next.js 15 + Tailwind + next-intl, Vercel deploy confirmed |
| M1 | Data layer | airspace.json (30+ closures), notices.json (50+ notices) populated |
| M2 | Homepage | Closure table/map, active count badge, filter bar |
| M3 | Closure detail pages | closures/[id] with NOTAM block, severity, risk narrative |
| M4 | Country pages | countries/[slug] with aggregated closures, aviation risk score |
| M5 | i18n | All 8 languages, RTL for Arabic, translation strings complete |
| M6 | Ads + launch | AdSense/Adsterra, About/FAQ/Privacy, sitemap, final Vercel push |

---

## Agent Team

### Frontend Agent
- Responsibilities: Closure cards, NOTAM pre-formatted block styling, severity badge system, map closure zones overlay, country risk score display, responsive layout
- Key files: `app/[locale]/page.tsx`, `app/[locale]/closures/[id]/page.tsx`, `app/[locale]/countries/[slug]/page.tsx`, `components/ClosureCard.tsx`, `components/NotamBlock.tsx`, `components/SeverityBadge.tsx`

### Backend / Data Agent
- Responsibilities: airspace.json and notices.json schema and population, closure-to-country linkage, API routes
- Key files: `public/data/airspace.json`, `public/data/notices.json`, `app/api/airspace/route.ts`, `app/api/notices/route.ts`

### SEO / Content Agent
- Responsibilities: Risk narratives for each closure, country page summaries, all meta tags, OG images, sitemap, FAQ/About content, translation strings
- Key files: `messages/en.json`, `app/sitemap.ts`, `public/robots.txt`, `app/[locale]/faq/page.tsx`

### QA Agent
- Responsibilities: All closure/[id] and countries/[slug] pages resolve, NOTAM block formatting correct, filter logic validated, mobile layout, Lighthouse
- Key files: `tests/`, Vercel preview URL validation

---

## SEO Strategy

| Target Keyword | Monthly Search Volume (est.) | Page |
|---|---|---|
| no fly zone tracker | 2,900 | Homepage |
| airspace restrictions war | 1,800 | Homepage / closures |
| conflict no fly zone 2026 | 2,200 | Homepage |
| ukraine no fly zone | 5,400 | countries/ukraine |
| airspace closure war zone | 1,600 | Homepage / closures |
| no fly zone map 2026 | 3,200 | Homepage |
| aviation risk war zone | 1,400 | Homepage / country pages |
| [country] airspace closed | varies | countries/[slug] |
| NOTAM conflict zone | 900 | closures/[id] |
| flight ban war zone | 1,200 | Homepage |

**On-page SEO rules:**
- Homepage H1: "Active No-Fly Zones & Conflict Airspace Closures 2026"
- Closure detail title: "[Closure Title] — Airspace Restriction | NoFly Regions"
- Country page title: "[Country] Airspace Restrictions & No-Fly Zone 2026 | NoFly Regions"
- FAQPage JSON-LD on FAQ page
- Dataset JSON-LD on homepage (aviation restriction dataset)
- Hreflang for all 8 locales
- Strong disclaimer text: "This site is for informational purposes only. Always consult official aviation authorities (ICAO, CAA, FAA) before conducting flight operations."

---

## Launch Checklist

- [ ] airspace.json populated with 30+ closures (active and recent historical)
- [ ] notices.json populated with 50+ NOTAM-style notices
- [ ] All closures/[id] pages statically generated without 404s
- [ ] All countries/[slug] pages statically generated without 404s
- [ ] NOTAM pre-formatted block displaying correctly with monospace styling
- [ ] Severity badge colour system correct (green → red scale)
- [ ] Active closures count badge on homepage updating from data
- [ ] Filter bar working (region, cause, severity)
- [ ] All 8 language translation files complete
- [ ] Arabic RTL rendering correct
- [ ] Aviation disclaimer present on homepage and closure pages
- [ ] Sitemap.xml submitted to Google Search Console
- [ ] Google AdSense ca-pub-7098271335538021 verified
- [ ] Adsterra units active
- [ ] Cookie consent banner live
- [ ] Privacy, About, FAQ pages published
- [ ] OG images set for homepage and country pages
- [ ] Lighthouse Performance > 80 on mobile
- [ ] No console errors in production
- [ ] Vercel domain nofly-regions.vercel.app live and HTTPS
- [ ] Related closures links resolve correctly
