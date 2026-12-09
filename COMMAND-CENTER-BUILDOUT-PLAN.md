# Command Center Buildout — Development Branch

Branch: `oj/command-center-buildout-2026-12-09`
Repository: `illins1/Elijah-os`
Status: Development-only. Nothing in this branch is published to the live site.

## Guardrails
- Do not modify the production `main` branch or deploy without Elijah's explicit approval.
- Preserve the existing mobile-first Command Center, pipeline, warm leads, TAPSAG links, and brand identity.
- TAPSAG Scripture Edition and the working photo/video gift flow remain first priority.
- Never expose secrets in source code. Use environment variables / server-side secrets.
- No campaign, social post, email, SMS, payment, or other external action without Elijah's explicit approval.
- Label unfinished or unconnected capabilities "Prototype" or "Coming Soon"; never imply a payment or upload succeeded when it has not.
- No paid service or plan upgrade without approval.

## Product modules to build into the Command Center
1. **TAPSAG Scripture Library** — searchable, structured Scripture reference database; source/version attribution; canonical book/chapter/verse fields; import validation; duplicate detection; search by reference, phrase, topic, and collection. Start with a legally usable translation/source and verify its license before importing or publishing text.
2. **Ebook Creator** — create a project from an outline or source material; chapter editor; Scripture/reference linking; cover and metadata; export-ready manuscript; later PDF/EPUB generation and product packaging. Require human review before export or sale.
3. **Landing Page Generator** — reusable mobile-first page templates; editable copy, media, contact/CTA fields; preview; publish only after approval. Keep customer projects isolated.
4. **Campaign Creator** — reusable, campaign-specific share page for churches, ministries, nonprofits, community groups, and individuals. Each campaign has its own organization identity, title, description, media, optional goal, contact details, campaign duration, and unique share URL.
5. **Private TAPSAG Design Studio** — owner-only background/media controls for the existing TAPSAG site. Preview before applying; maintain image history and restore; public visitors can view but never change the background.
6. **Shared Media Library** — organized assets with ownership, usage rights, alt text, file type/size, and references to the projects using each asset.
7. **E-commerce (separate phase)** — same TAPSAG visual system, but a distinct product storefront and cart. Initial digital-product candidates: Scripture prints, 2027 calendars, prayer journals, and ebooks. Do not merge cart/checkout into the gift flow or delay Scripture Edition.

## Campaign payment rules
- A campaign's payment destination belongs to that campaign, never to the global TAPSAG default.
- Support only payment methods that can be safely linked and verified (for example, an organization's own Cash App, PayPal, Venmo, or Stripe destination).
- Donations/payments should go directly to the campaign owner. TAPSAG must not collect or hold campaign donations unless a separately reviewed, approved payment architecture explicitly changes that policy.
- Validate destination format and require owner confirmation/verification before publishing. Display the recipient clearly.
- Campaign length can be short (day/week/month) or indefinite. Store timezone, start/end, status, and extension history; expire automatically only when the owner has chosen an end date.
- No live payments in the prototype. Never collect real card/bank credentials in this app.

## Technical sequence
### Phase 0 — safe groundwork (current branch)
- Record architecture, guardrails, data model, acceptance criteria, and handoff notes.
- Build a clearly marked frontend prototype for review; no production writes, live payments, or persistent uploads.
- Inspect the existing TAPSAG theme endpoints and storage before implementation; reuse the established owner-only control rather than create a parallel theme system.

### Phase 1 — Scripture foundation (first real module)
- Inspect existing TAPSAG repository data model and hosting limits.
- Choose a translation with a confirmed redistribution/search license.
- Create normalized schema: translation, book, chapter, verse, source/license, import batch.
- Build import validator and search API; add tests for references, accents/punctuation, phrase matching, and missing verses.
- Keep the working gift endpoints unchanged.

### Phase 2 — owner-only Design Studio + Media Library
- Audit current `get-theme.js` / `set-theme.js`, `OWNER_KEY`, and `_store.js` before touching them.
- Require server-side owner authorization for every write; never put owner secrets in browser JS.
- Use persistent object storage, not deployment filesystem, for uploaded media.
- Validate MIME type, extension, size, image dimensions, and safe decoding; generate safe thumbnails; keep old versions for restore.
- Preview on mobile and desktop; apply only after explicit owner confirmation.

### Phase 3 — Campaign Creator
- Define campaign and destination schema; isolate each tenant's data.
- Validate/verify payment destination and show recipient identity.
- Build unique campaign links, expiry/extension controls, media fallback, and owner preview.
- Add rate limits, abuse reporting, privacy/terms, retention/deletion rules, and audit trail before public launch.

### Phase 4 — Ebook and Landing Page builders
- Shared project/file model, version history, autosave, export validation, and approval gates.
- Generated copy/media remains draft until Elijah approves.
- No silent publishing.

### Phase 5 — separate digital storefront
- Separate routes/data/checkout from the photo/video gift flow.
- Test products, delivery, refunds, tax handling, and accessibility before launch.

## Definition of done for every module
- Works on Android mobile and desktop.
- No secrets in client code or Git history.
- Validates inputs and reports failures honestly.
- Has loading, empty, success, and error states.
- Uses persistent storage only after it is configured and tested.
- Has automated tests for core behavior.
- Is clearly marked as development-only until reviewed and approved by Elijah.
- No deploy, payment activation, outreach, or publishing without approval.
