# Pro-H2O Water Well Drilling & Pump Co · QM Client

**Status:** Onboarding — landing page in planning phase
**Started:** 2026-05-07
**Service ask:** Sabri Suby–style smart-pump landing page → lead capture + qualify → GHL automation

---

## Contact Snapshot

| Field | Value |
|---|---|
| **Company** | Pro-H2O Water Well Drilling & Pump Company |
| **Owner** | Mike (per `mike@proh2odrilling.com` + Yelp reviews) — also "Erin" mentioned in reviews (technician or co-owner — verify) |
| **Phone** | (805) 674-8674 |
| **Email** | mike@proh2odrilling.com |
| **Website** | https://www.proh2odrilling.com |
| **HQ** | Paso Robles, CA |
| **Service Area** | Paso Robles · Pismo Beach · San Simeon (Central Coast) |
| **Year founded** | 1999 (~26 years in business) |
| **Licenses** | General Engineering #767541 · C57 Water Well Drilling #767541 |
| **Trust** | BBB Accredited 2025-01-13 |
| **GHL** | Sub-account exists (per Don) — verify location ID + PIT |
| **Patent** | US Patent **#12,378,753** — Smart Pump House (the moat) |

---

## The Wedge: Smart Pump House

This is a genuine competitive moat. Mike has invented and **patented** an all-in-one prefab pump house that combines (per their site):

- Constant Pressure VFD (Variable Frequency Drive)
- Steel pump mount
- Prefab pump house with door + light
- Leak detection
- Fire-plan pump option
- Electric + tanks included

**Built-in scarcity already on their site:** "Discounted Price for the first 20" units.

No competitor on the Central Coast (or that we found nationwide in a quick search) has a patented prefab pump house. This is the angle every piece of marketing should pivot around.

---

## Audience for the Landing Page

Rural / agricultural Central Coast property owners — primarily:
- Vineyards (Paso AVA — exploding demand)
- Cattle / livestock ranches
- Custom-home builders on parcels with no city water
- High-value rural residential (Paso, Atascadero, Templeton, San Simeon, Cambria)

Specific triggers / pains:
- Pump fails on Friday night, no water for 3 days
- New build needs well + pump system from scratch
- Vineyard expansion → ag-grade pump capacity needed
- Fire-readiness pressure (CA insurance + Cal Fire compliance)
- Existing system is jerry-rigged, leak-prone, unreliable

---

## Deliverable Plan

1. **One Sabri Suby–style long-form landing page** focused on the Smart Pump House
2. **Interactive Well Health Score quiz** as the lead magnet (qualifies + personalizes)
3. **Lead routing in GHL:** quiz score → tag → automation (drip for cold, Mike-call alert for hot)
4. **High-value content offer:** "Paso Robles Well Owner's Survival Guide" PDF (delivered instantly)
5. **Trust stack:** patent badge, license #s, BBB seal, 1999 founded, real testimonials (need to collect)

Hosting plan: Netlify, single-page React app on a subdomain (e.g., `smart.proh2odrilling.com` or new domain Don picks). Pattern matches MAG / Ryan Courtney builds.

---

## Open Questions for Don / Mike Before Build

1. **Lead magnet greenlight** — Does Mike want the Well Health Score quiz format, OR a simpler PDF download? Quiz is higher-converting but requires more build time.
2. **The offer** — what's the actual hook?
   - "Free on-site well evaluation (normally $X)" — is this real, will Mike honor it?
   - "Patent-protected Smart Pump House — first 20 at discount price of $X" — what's the price, what's retail?
3. **Verifiable testimonials** — can we get 3–5 real testimonials with first names + property type (e.g., "Dotty H., Terra Bella Vineyards")? Yelp/Google reviews exist; need permission to use names.
4. **Real numbers** — for the "math of pump failure" section we need verified figures. Avg emergency repair cost? Avg downtime? Per memory `feedback_no_ad_exaggeration` — verified-or-nothing.
5. **Domain** — new subdomain on proh2odrilling.com, or new domain (e.g., smartpumphouse.com)?
6. **Phone routing** — should the landing-page CTA call Mike's mobile, or a tracking number we set up in GHL?
7. **Fire-readiness angle** — is this a real differentiator? CA fire insurance is brutal right now; if Smart Pump House qualifies for Cal Fire / insurance compliance, that's a massive secondary hook.
8. **Mike vs Erin** — who fields incoming leads? Confirms who calls go to.
9. **Service-area boundaries** — strict to SLO/Northern SB County, or willing to travel for $20K+ jobs?

---

## Per-Client TODO

- [ ] Verify proh2o-drilling sub-account in GHL — pull location ID + PIT
- [ ] Add Pro-H2O to Supabase `agency_clients` + tag `qm-active`
- [ ] Get Mike on a 30-min call to answer Open Questions list above
- [ ] Build landing page after Don greenlights strategy
- [ ] Wire Netlify form → ghl-form-webhook → Pro-H2O sub-account
- [ ] Configure GHL automation: quiz scoring → tag → drip OR hot-lead alert
- [ ] Generate the "Well Owner's Survival Guide" PDF lead magnet
- [ ] Connect Google Ads campaign once page is converting

---

## Last Updated

**2026-05-07** — Initial intake + strategy doc drafted. Awaiting Don's greenlight on `landing-page-strategy.md` before build.
