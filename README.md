# Pro-H2O Water Well Drilling & Pump Co · Smart Pump House Landing Page

Sabri Suby–style direct-response landing page for **Pro-H2O Water Well Drilling & Pump Company** in Paso Robles, CA — promoting their **patented Smart Pump House (US Patent #12,378,753)** to Central Coast property owners.

Built by [TrueXpanse](https://truexpanse.com) · Quantum Marketing client · Hosting: Netlify

---

## Quick links

- **Live site:** _(staging URL TBD after build)_
- **Client site (existing):** https://www.proh2odrilling.com
- **Strategy doc:** [`projects/qm-clients/proh2o-drilling/landing-page-strategy.md`](https://github.com/truexpanse1/proh2o-drilling/blob/main/STRATEGY.md)
- **Status:** [`projects/qm-clients/proh2o-drilling/status.md`](https://github.com/truexpanse1/proh2o-drilling/blob/main/STATUS.md)

---

## Client snapshot

| Field | Value |
|---|---|
| Owner contact | Mike — `mike@proh2odrilling.com` · (805) 674-8674 |
| HQ | Paso Robles, CA |
| Service area | Pismo Beach · Paso Robles · San Simeon (Central Coast) |
| Founded | 1999 |
| Licenses | General Engineering #767541 · C57 Water Well Drilling #767541 |
| Trust | BBB Accredited 2025-01-13 |
| Patent | **US #12,378,753** — Smart Pump House (the moat) |

---

## Asset Catalog

All assets in [`assets/scraped/`](./assets/scraped/) were harvested from the live proh2odrilling.com site (originally hosted on `lirp.cdn-website.com`). Two categories:

### `assets/scraped/photos/` — 14 real project photos

These are authentic Pro-H2O project photos pulled from their Facebook portfolio (filenames preserve the original FB asset IDs). Use freely in the new landing page.

| File | Subject | Best use | Quality |
|---|---|---|---|
| **`IMG_2324.jpeg`** | **THE Smart Pump House** — blue & white prefab structure with door | **HERO product shot** — landing page hero, "What's the Smart Pump House?" section | ⭐⭐⭐ |
| **`27067200_*.jpg`** | Pro-H2O drilling truck with company branding (older phone # visible) | Brand authority, "Locally owned since 1999" section | ⭐⭐⭐ |
| **`70963341_*.jpg`** | Solar-powered ranch installation with Central Coast hills behind | Hero alternate · ag/ranch testimonial section | ⭐⭐⭐ |
| **`41072604_*.jpg`** | Wellhead with PRO-H2O **stamped concrete pad** | "Quality finish" proof · branded craftsmanship section | ⭐⭐⭐ |
| **`26815316_*.jpg`** | Wellhead with sweeping mountain range backdrop | Hero alternate · "Built for Central Coast properties" | ⭐⭐⭐ |
| **`27857966_*.jpg`** | Drill rig overlooking the Pacific Ocean from a cliff | Epic location proof · service-area section | ⭐⭐⭐ |
| **`41210455_*.jpg`** | **Pentair/Pentek IntelliDrive Constant Pressure Controller** + galvanized water tank | "What's inside the Smart Pump House" — real VFD tech proof | ⭐⭐ |
| **`50075717_*.jpg`** | **Franklin Electric SubDrive Connect** VFD controller | "What's inside" — brand-name tech credibility | ⭐⭐ |
| **`26992332_*.jpg`** | **Franklin Electric J-Class SandHandler** submersible pump (with patent label visible) | Tech detail shot · pump quality | ⭐⭐ |
| **`26903933_*.jpg`** | Drilling rig in active operation with rolling hills | Action/process section · "How drilling works" | ⭐⭐ |
| **`49748506_*.jpg`** | Drill rig set up on cliff overlooking Pacific Ocean | Process shot · ocean/coastal location | ⭐⭐ |
| **`59606370_*.jpg`** | New solar panel pump installation on rural property | Solar installation proof | ⭐⭐ |
| **`26814524_*.jpg`** | Worker driving Bobcat mini-excavator at site | "We do site prep too" · process section | ⭐ |
| **`solar-one.jpg`** | Solar panel array in an orchard (lower res) | Solar pump testimonial · low-priority filler | ⭐ |

### `assets/scraped/backgrounds/` — 6 background textures

Lower-priority — these are likely stock or generic backgrounds the previous web designer used. Most should be REPLACED with proper section backgrounds in the new build (use real project photos with overlays instead).

| File | Subject | Recommendation |
|---|---|---|
| `drilling-bg-1.jpg` | Blue/white drill head against sky | ⚠️ Likely stock — replace with real drill rig photo |
| `drilling-bg-2.jpg` | Drilling background variant | ⚠️ Replace |
| `pump-installation-bg.jpg` | Red industrial pump tanks | ⚠️ Looks like stock — replace with `41210455_*.jpg` instead |
| `pump-installation-bg-2.jpg` | Pump installation variant | ⚠️ Replace |
| `pump-work-bg-2.jpg` | Generic pump work background | ⚠️ Replace |
| `contact-bg-1.jpg` | Generic contact-section background | ⚠️ Replace with Central Coast hills photo |

### Stock photos intentionally NOT scraped

These were on the existing site but are licensed stock and shouldn't be reused in our build:
- `GettyImages-822285328` — Getty Images stock
- `ThinkstockPhotos-144953806` — Thinkstock stock

---

## Brand & tech facts surfaced from the photos

These are useful claims for the landing page copy because we have the photographic proof:

- **Pentair / Pentek IntelliDrive** Constant Pressure Controllers
- **Franklin Electric SubDrive Connect** VFDs
- **Franklin Electric J-Class SandHandler** submersible pumps (CSA-certified, NSF/ANSI 61 drinking-water rated)
- Branded concrete pads on every install (PRO-H2O stamped)
- Service across Central Coast — drill rigs photographed from inland Paso ranches to Pacific cliffs

Per the verified-or-nothing rule, every brand claim above is backed by a photo in `assets/scraped/photos/`.

---

## Image gaps to fill (additional photography needed)

To round out a Sabri-style landing page, we still want:

1. **Mike (and/or Erin)** — owner head-shot for the "Dear ranch owner" letter section
2. **Before/after pairs** — old jerry-rigged pump system → installed Smart Pump House
3. **Customer + installation** photo (consent required — vineyard owner shaking Mike's hand at handover)
4. **Smart Pump House interior** showing the actual components installed inside
5. **Cal Fire / fire-readiness proof** if applicable
6. **Map graphic** of service area (Pismo → Paso → San Simeon)

Don is providing access to Pro-H2O's company hard-drive folder for additional assets.

---

## Repo structure

```
.
├── README.md                  ← this file
├── STATUS.md                  ← project status (mirrors projects/qm-clients/proh2o-drilling/status.md)
├── STRATEGY.md                ← landing page strategy + wireframe + copy framework
└── assets/
    └── scraped/
        ├── photos/            ← 14 real project photos (USE THESE)
        └── backgrounds/       ← 6 background textures (mostly replace)
```

Once Don greenlights the strategy, the React/Vite landing page scaffold gets added at the root level.

---

## License & ownership

Code MIT-licensed by TrueXpanse for delivery to Pro-H2O. Photo assets owned by Pro-H2O Water Well Drilling & Pump Company.
