# Front Range Property & Micro-Location Opportunities — Command Center Build Brief

## Decision / product placement
Add **Front Range Property Opportunities** as a permanent, separate operation in the existing Command Center Watch tab and the shared morning Briefing. Keep TAPSAG.shop first and Mile High AI separate. Do not redesign or rebuild the Command Center.

Repository: `illins1/Elijah-os`
Primary app: `command-center/index.html`
Shared morning feed: `command-center/briefing.json`

## What I found in the current app
- The app already has a Watch tab and a local Watchlist system in `command-center/index.html`.
- The Watchlist currently saves to this phone/browser's local storage and has capture, search, filters, notes, status, and backup/restore.
- The shared morning briefing is driven by `command-center/briefing.json`; the page fetches it on load, every five minutes, and when the page becomes visible.
- Therefore: do not build a second generic Watchlist. Add a dedicated Real Estate / Property Opportunities lane inside the existing Watch tab, and a compact permanent summary card in the morning Briefing.
- Important limitation: editing `briefing.json` makes the briefing shared and refreshed, but it does not itself discover new listings. A real daily property scan needs a scheduled data-collection process or a documented manual refresh workflow. Do not claim automatic market discovery until that is implemented and tested.

## Mission and geography
First priority is the blocks and commercial properties around **Englewood Public Library and Englewood CityCenter**, including nearby plazas, vacant storefronts, underused buildings, empty lots, and legal outdoor commercial spaces. Include Englewood Parkway and nearby commercial parcels. Secondary zones: South Broadway, then Hampden Avenue. Expand to Denver metro / Front Range only after the first zone is covered.

## Opportunity types — search cheapest practical entry first
Do not restrict results to buildings for sale. Search and rank all of these:
1. Temporary / low-commitment use of private commercial frontage, patio, parking area, or a small pad site (written owner permission required).
2. Food-vending / hot-dog cart or stand locations, including private-property host agreements and permitted event locations.
3. Small outdoor vendor pads, kiosks, booths, market stalls, pop-ups, and shared retail space.
4. Very small storefronts, subleases, shared commercial space, and short-term / flexible leases.
5. Vacant retail suites and plaza spaces suitable for a tenant or small operator.
6. Vacant lots / land leases / ground leases and small commercial parcels.
7. Whole commercial buildings for lease or sale, including owner-partnership and redevelopment possibilities.

For every lead, estimate the **minimum realistic cash needed to get operational**, not just the asking rent. Show separate line items where possible: deposit, first rent, utility/setup costs, permits/licenses, insurance, equipment/cart, initial inventory, and any required build-out. If the amount cannot be verified, say **unknown / quote required** and list who to call. Never invent an entry-cost estimate.

## Ranking
Default sort: **lowest verified minimum startup cash → highest**. Also provide filters for:
- Lowest cash to start
- Rent / license / temporary use
- Food vending / hot-dog stand
- Storefront / kiosk / plaza
- Vacant land / pad site
- Purchase / investment
- Partner / investor required
- Needs verification

Show both the total estimated startup cash and monthly recurring cost, and distinguish one-time costs from recurring costs. Allow sorting by total cash, monthly cost, and distance from the library.

## Property / opportunity record fields
Each record should support:
- Unique ID; title; complete address; map link / coordinates if available
- Distance or zone relative to Englewood Public Library / CityCenter
- Opportunity type and proposed permitted use
- Current status (available, listed, owner-contact needed, unverified, unavailable)
- Listing/source URL and source name
- Date last checked and date last verified
- Photos if available
- Rent / sale price / lease terms / term length / deposit, with source
- Estimated startup cash, itemized and confidence-tagged
- Estimated monthly recurring costs, itemized where known
- Owner / landlord / listing broker / property manager names
- Direct phone, email, contact URL; only publish verified public business contact details
- Contact role and whether they are decision-maker or intermediary
- Call, text, email and listing actions when a valid contact/link exists
- Suggested call script and text/email template
- Solo / partner / investor recommendation, with reason
- Required permits, zoning/use questions, health/fire/building/accessibility considerations to verify
- Notes, contact history, next follow-up date, status, next action
- Archive reason while retaining historical record

## Hot-dog stand / outdoor use compliance guardrails
For food vending or outdoor sales, do not imply that a vacant frontage or parking space is automatically usable. Each lead must prompt verification of:
- Whether the site is private property or public right-of-way
- Written permission from the property owner / authorized manager
- City of Englewood zoning, land-use, temporary-use, sign, and vending requirements
- Tri-County Health / applicable public-health food establishment and mobile-vending requirements
- Fire, safety, utilities, handwashing, waste, accessibility, and insurance requirements as applicable
- Whether the proposed cart, stand, trailer, or outdoor display is allowed at that exact address
Mark all requirements as **verify with authority** until confirmed from official sources. Do not present legal or permit conclusions as established without current official source citations.

## Solo vs partnership assessment
For each lead, classify:
- **Solo / low-capital test:** only when the verified startup cash, operating requirements, and legal permissions appear manageable without outside capital.
- **Owner agreement / host partnership:** suitable for a vendor pad, frontage license, pop-up, tenant sourcing, or short-term use.
- **Capital / operating partner:** requires equipment, improvements, staffing, construction, or working capital beyond the low-capital threshold.
- **Investor / developer partnership:** acquisition, major rehabilitation, or redevelopment.
Explain why and list the exact missing information. Do not recommend raising money or soliciting investors without appropriate legal review.

## Contact-first workflow
Every lead should have a clear **Who to contact first** field and one-tap Call / Text / Email / Open listing actions where supported. Provide a short, tailored script asking:
- Is the space still available?
- Who has authority to approve the use?
- Would they consider a short-term license, pop-up, vendor pad, or low-cost trial?
- What are rent, deposit, term, utilities, insurance, and restrictions?
- Would they consider a tenant-sourcing or documented partnership arrangement?
Do not send messages automatically. The user reviews and initiates every contact.

## Morning Briefing
Add a permanent concise Front Range Property Opportunities card showing:
- Number of active leads and number needing verification
- Cheapest verified entry opportunity and its total startup cash (or say unknown)
- New opportunities discovered since last briefing
- Price / availability changes
- Calls, texts, and follow-ups due today
- One recommended next action
- Last successful scan / last verified date and any data-source failure

Keep this section visible every morning, even if there are no new leads. Do not remove older leads just because there is no change.

## Data integrity and automation
- Use primary listing pages, owner/broker sources, official city / county / health authority sources wherever possible.
- Keep source URL and last-checked timestamp on every lead.
- Never fabricate owner names, phone numbers, emails, asking prices, vacancy status, permits, or financial projections.
- Distinguish active verified listing from old news, stale listing, and unconfirmed vacancy.
- Start with a reliable manual/assisted refresh if automated source access is not available.
- If implementing scheduled scans, use an existing approved GitHub Actions / automation pattern only after checking repo workflows and deployment setup. Do not add paid APIs or secrets without approval. Log scan timestamp, sources checked, failures, and newly changed records.
- Keep a human review step before leads are marked verified or before contacting anyone.
- Do not change TAPSAG, Mile High AI, current Watchlist behavior, existing briefing cards, or the visual design except what is required to add this lane.

## Acceptance tests
1. A dedicated Real Estate / Property Opportunities section is visible inside the existing Watch tab.
2. A permanent property summary appears in the shared morning Briefing.
3. Seed the lane with the existing Englewood leads only as **needs re-verification**, not confirmed current availability:
   - 340 W Hampden Avenue — previously advertised two suites; verify current availability, terms, owner openness, and contact.
   - 3818 S Broadway — previously advertised for sale; verify current status and listing contact.
   - CityCenter / library-area vacant storefronts, plazas, and lots — research and add individual address-level records only when sourced.
4. Cheapest-first sorting works and unknown costs are not treated as $0.
5. Call / text / email / listing actions work only when verified contact data exists.
6. Every food-vending / outdoor-space record includes the compliance checklist.
7. A stale or failed scan is clearly shown; the app never pretends a refresh succeeded.
8. Existing TAPSAG, Mile High AI, Content, Ask, and general Watchlist features remain intact.
9. Mobile layout and existing phone-first interaction patterns are preserved.
