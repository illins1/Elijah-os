# Elijah-os — Shared AI Team Briefing
**Last updated:** December 16, 2026  
**Owner / final decision-maker:** Elijah

## How the team works
- **OJ (ChatGPT):** strategy, priorities, hooks, scripts, captions, hashtags, planning, review, and coordination.
- **Claude:** technical implementation, coding, automation, debugging, and architecture.
- **Perplexity:** external research, source checking, market and competitor research, and current information.
- **Elijah:** owns the projects and makes final decisions. Nothing is published, deployed to production, spent, or sent on Elijah's behalf without his explicit approval.

These assistants do **not** automatically share chats or memory. This document is the shared project context. At the start of a new assistant session, Elijah should paste this briefing or the relevant sections and ask the assistant to read it before proposing changes. After important decisions, update this file so the team stays aligned. Do not assume another assistant has seen a conversation unless Elijah says so.

## Today's execution brief — Sunday, December 13, 2026 (Denver)

Elijah approved this order for today's work:
1. Finish Stripe checkout verification end to end. Confirm account/live-mode readiness, the correct TAPSAG checkout amount and product, payment confirmation, return/success page, and refund/test cleanup as appropriate. Do not expose secret keys or make a real charge without Elijah's approval.
2. Verify Cash App receiving and payout setup for the displayed destination $tapsag1. Confirm the account identity, receiving capability, linked bank/debit destination, and any account limits or verification holds. Do not claim payouts are ready until the account itself confirms.
3. Complete Twilio/SMS readiness. The previously reported blocker was missing Twilio Account SID, Auth Token, and sending phone number in Netlify. Check Twilio account/A2P requirements and Netlify production variables; keep SMS locked until a real end-to-end send and payment flow passes.
4. Resume social publishing through Metricool. Current Metricool brand lookup (Dec 13) confirms brand "Tapsag.shop", brand ID 6841557, timezone America/Denver, Instagram connection label "tapsagshop", TikTok connection label "doas496", and YouTube channel ID UCSbg3zxT5kVK-RJQlBKFmEA. These are connected identifiers, not proof that each is the intended public account. Metricool returned zero scheduled posts for Dec 13–14, 2026. Verify account destinations and content with Elijah before scheduling or publishing.
5. Keep the Command Center's shared AI team briefing current. OJ can update this file in GitHub; Claude must read the latest main-branch version at the start of its session. GitHub is the shared handoff/source of truth, not a live chat bridge.

Elijah remains final approver. No publishing, production changes, payments, spend, or deployments without explicit approval. Report verified completion separately from planned or pending work.

## Verified status — Dec 13, 2026, 10:55 AM Denver (Claude)
Checked: tapsag-shop code and production deploy (commit 5f8b190), Netlify variable names and last-day function counts, Metricool, and one connected Gmail inbox. Not checked: Stripe, Twilio and Cash App dashboards, or a fresh live test in a browser.

| Item | Status | What is true | Next |
|---|---|---|---|
| Stripe checkout | Not tested | Secret key and webhook secret present in production; test/live mode unknown; no checkout or webhook calls in the last day | Elijah approves the owner-only test patch; confirms mode and webhook endpoint in Stripe |
| Cash App $tapsag1 | Not verified | Link is in the site code | Elijah checks in the app |
| Twilio SMS | Blocked, locked | TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER and SMS_ENABLED are absent | Resolve recipient-consent question with Twilio before spending |
| Social | Resumed | Psalm 118:24 published Dec 12 to Instagram, TikTok (@doas496), YouTube; nothing upcoming scheduled | OJ prepares Proverbs 3:5-6; Elijah approves |
| Email gifts | Working | Save and send calls with no errors in the last day | None |
| OPENAI_API_KEY, OWNER_KEY | Present | In Netlify production; behavior not re-tested | Live moderation test |
| hello@tapsag.shop | Send only | Inbound test bounced Dec 12 | Contact stays tapsag1940@gmail.com |

**SMS design risk:** Twilio's messaging policy asks for consent from the message recipient and says third-party consent is not acceptable (https://www.twilio.com/en-us/legal/messaging-policy). TAPSAG texts a number typed by the sender, so approval is doubtful as designed. The free "Text" share button (sends from the sender's own phone) needs no Twilio.

**Order note:** Stripe cannot be tested in the current code while SMS is closed, because checkout requires Twilio settings. The prepared patch removes that dependency for the owner only.

## Reciprocal gift + private SMS test — Dec 14, 2026 (Claude): DEPLOYED
Elijah approved; live at https://tapsag.shop (commit 41cbb56). Public SMS still Coming Soon. Home page confirmed live; a real gift link and email still need a check on Elijah's phone.

**Waiting for approval (branches, not live):** Send by Text and optional contact picker; only library verses can be saved or sent; TAPSAG stats page in the Command Center. Branches: tapsag-shop `pass-the-blessing-v2`, Elijah-os `tapsag-stats`.

**Content decision needed:** site verses read as NIV wording, with no NIV notice on the site. Biblica sets conditions for quoting (https://www.biblica.com/permissions/). OJ and Elijah: confirm the translation; KJV is public domain in the US.

Earlier notes from the build:
- Built and tested locally (phone + desktop, email/SMS/storage simulated): pass-it-on section on the gift page, gift link preview, anonymous source counts, sender permission box for SMS (hidden while locked), owner-only Stripe test (test keys only, sends no text), owner-only one-number Twilio test.
- Not tested: real email from the new build, real Twilio send, real Stripe test, link previews on real apps.
- Needs from Elijah: deploy approval; Stripe test key + test webhook secret; Twilio account, number and test number in Netlify. Do not set SMS_ENABLED.
- Open: written confirmation from Twilio that a sender-attested gift text is allowed. Its policy rejects third-party consent, so the permission box alone may not qualify.

### Social links (use in bios and descriptions; show tapsag.shop on screen in videos)
| Platform | Link |
|---|---|
| Instagram | https://tapsag.shop/?src=instagram |
| TikTok | https://tapsag.shop/?src=tiktok |
| YouTube | https://tapsag.shop/?src=youtube |
| Facebook | https://tapsag.shop/?src=facebook |
| X | https://tapsag.shop/?src=x |
| LinkedIn | https://tapsag.shop/?src=linkedin |

Tracking tags count only after deploy. Each intro video: one verse, show the gift being made, end on "Create your gift at tapsag.shop".

## Elijah's product decision — paid $1.99 SMS stays in scope (Dec 13, 2026)

Elijah explicitly wants to preserve and finish the paid $1.99 SMS gift-delivery feature. Do not treat the free native phone-share option as a replacement for the paid TAPSAG SMS product. They are separate:
- Free share: opens the sender's own messaging app; no TAPSAG SMS charge.
- Paid SMS: TAPSAG sends one gift text through its messaging provider after checkout, with clear delivery status.

Do not remove, quietly hide, or abandon the paid SMS feature. Keep it visibly "Coming Soon" until provider approval, recipient-consent controls, registration/verification, payment and delivery are all tested. Do not charge customers while SMS is unavailable.

### Required technical/compliance investigation for Claude
- Review the current Twilio Messaging Policy and the current Toll-Free Verification requirements, not only the generic A2P 10DLC route.
- Twilio's current Toll-Free Verification guidance describes a possible consumer-driven, individually selected, one-time message use case, but requires the sender to affirm that the recipient has already given prior consent; it also requires clear sender identity/purpose and disclosures. Investigate whether this exact TAPSAG gift flow qualifies and get confirmation from Twilio before buying/registering a number or enabling sends.
- Do not assume the sender's phone-number entry alone equals recipient consent. Do not design around unsolicited surprise texts. If the sender cannot truthfully confirm prior recipient permission, block the paid SMS send and offer the free native share instead.
- Assess whether a verified toll-free number is a better fit than 10DLC for this one-time consumer-initiated gift message; compare costs, approval requirements and expected time. No purchase/spend without Elijah's approval.
- If a permitted route exists, design an explicit unchecked sender attestation that they have the recipient's prior consent for this one-time TAPSAG gift text; identify TAPSAG and the sender in the message; include required HELP/STOP, message/data-rate and privacy/terms disclosures; retain consent evidence; implement opt-out and abuse controls. Validate exact language and flow with Twilio before release.
- Keep the $1.99 price/checkout product in the product plan, but separate Stripe checkout testing from Twilio availability using an owner-only, test-mode-only path. Never make a real charge for the owner test without Elijah's explicit approval. A successful Stripe test must not send a real SMS.
- Preserve the free email gift and free native phone-share paths regardless of paid SMS status.

## TAPSAG full-launch push — Dec 17, 2026 (OJ)
- Rechecked Metricool brand `Tapsag.shop`, ID `6841557`, timezone `America/Denver`: Instagram `tapsagshop`, TikTok `doas496`, YouTube channel ID `UCSbg3zxT5kVK-RJQlBKFmEA` are connected. These identifiers still need Elijah's confirmation as the intended public destinations.
- Metricool scheduled posts Dec 17–31: none.
- Best-time history suggests Instagram 10 AM–12 PM, TikTok 10 AM or 6 PM, YouTube about 4 PM Mountain Time. Proposed five-day launch run Dec 17–21 uses 15 placements of the reported 20 monthly Free-plan placements; keep 5 in reserve.
- Created Creative Claw default brand theme `TAPSAG.shop` with existing indigo/gold palette, Cormorant Garamond + Inter, and faith-centered voice notes. No generation credits spent on theme setup.
- Added Command Center quick links to NotebookLM and a NotebookLM-ready TAPSAG launch source pack. NotebookLM itself is not connected to ChatGPT; Elijah opens it and uploads the source pack manually.
- Page Builder now offers a separate-tab preview after a page is built; the form and preview remain in the Command Center tab.
- No post has been scheduled or published. Each creative, caption, account destination and time still requires Elijah's approval.
- Creative Claw balance checked: 0 credits. Existing Dec 12 media assets (five narration tracks, three generated backgrounds, one existing video and two merged video outputs) can be reused. Do not start paid image/video generation or full-resolution exports without Elijah's approval and credits.
- Remaining live-launch checks: verify the intended TikTok/YouTube public accounts, recheck production moderation behavior and owner controls, verify Cash App receiving/payout status. Photo/video gift flow has previously been reported successful. Keep SMS Coming Soon; paid SMS is not part of the launch promise until consent/compliance and delivery tests pass.

## Priority 1 — TAPSAG.shop
**Website:** https://tapsag.shop  
**Meaning:** Take A Picture, Send A Gift.  
**Flagship:** Scripture Edition — send a photo or video with Scripture and a personal note as a gift.

### Brand and experience
- Preserve the existing brand and layout; do not redesign without Elijah's approval.
- Visual identity: indigo and gold, Cormorant Garamond + Inter, T-ring logo.
- Keep faith-based, clean content.
- TAPSAG is the flagship and takes priority over side projects.

### Known technical status (reported by Elijah / prior testing)
- Photo-gift end-to-end flow has been tested successfully.
- Video-gift flow, recipient page, success page, email, and share link have been reported working.
- Resend sender is verified: TAPSAG <hello@tapsag.shop>.
- Cash App payment link shown on the gift page: $tapsag1.
- Still-open or not yet confirmed: Stripe end-to-end test; live moderation test; owner-only background controls; Twilio A2P and phone/SMS setup (see Verified status above). SMS is intentionally marked “Coming Soon” until approved and ready.
- Do not claim an open item is complete without a fresh test or explicit confirmation from Elijah.
- Netlify site previously identified as profound-bunny-f537d5; deploys from the main branch. Avoid paid services unless Elijah approves.

### Scripture Library — immediate content priority
- Elijah's immediate priority is compiling a structured, searchable Scripture library and its associated messages/content. The five launch Shorts are the first content batch, not the whole library.
- Prior planning proposed starting with about 100 curated Scriptures, growing to 200–300, and eventually hundreds or thousands. Treat these as planning targets, not completed content.
- Proposed starter categories: Peace & Comfort; Hope & Encouragement; Faith & Trust; Love & Relationships; Gratitude & Praise; Wisdom & Guidance.
- Each Scripture record should include: exact text; book, chapter and verse; Bible translation/version; one or more categories; relevant search keywords/topics. Add a short message or reflection only where intended and clearly distinguish it from the Bible text.
- Search should support Scripture text and meaningful words/topics/keywords so visitors can find a verse by the idea or situation they have in mind.
- Respect translation copyright and licensing. Do not bulk-copy a translation unless its use is permitted; identify the chosen translation before building a large dataset.
- Technical first step for Claude: inspect the existing repository and determine where the current Scripture entries live (code, file, or database). Extend the existing implementation; do not create a disconnected second library or replace working behavior.
- Preserve the current TAPSAG Scripture Edition experience: find Scripture, choose photo/video, add a personal message, send encouragement; recipient sees Scripture, media, and message and can respond/send another gift.
- OJ coordinates content taxonomy, verse selection, messages, and content QA; Claude inspects/builds the data structure and search; Perplexity checks source/licensing information; Elijah approves translation and final content choices.

### Separate future workstream — TAPSAG Digital Store / E-commerce
- This is a separate storefront/workstream from the Scripture Edition gift flow, but it should preserve the same TAPSAG visual identity and clean, familiar design. Do not redesign the flagship Scripture site.
- Elijah wants a YouTube-like product-card browsing experience: compact cards, ideally three across on wider screens; use two across on narrow phone screens if three would be too cramped. Keep cards scrollable vertically like the existing Scripture browsing experience.
- Each card should show enough of the product/print to recognize it, with a short title/description and a clear “View details” action. Opening a card should show a larger product image/preview, fuller description and details, and a smooth path to add it to a cart or proceed toward purchase.
- Include a search bar so visitors can search for print/product ideas using words or themes they have in mind.
- Product ideas include printable wall art, 2027 Scripture calendars, prayer journals, planners, ebooks, and bundles. Prefer original or properly commercially licensed material.
- Prior planning included indicative digital product price concepts (wall art $3–5; calendars $5–7; planners/journals around $7; bundles $12–19); these are ideas only, not approved final prices.
- Timing: Elijah's intended sequence is to get the Scripture Edition soft launch/content ready first, then bring the e-commerce version online a couple of days later if feasible. Friday, December 11, 2026 is the current target date discussed for the soft-launch push; confirm readiness rather than assuming launch has occurred.
- Claude should first inspect current site structure and propose the smallest safe way to create this as a separate storefront/route or companion experience. Do not implement, connect payments, or deploy without Elijah's approval. Keep checkout/cart and digital delivery status explicit; never present a demo cart as a live payment system.

### Social content and publishing
- First content theme: Psalm 118:24 — “Today Is a Gift From God.”
- Five proposed launch Shorts:
  1. Psalm 118:24 — Today Is a Gift From God.
  2. Proverbs 3:5–6 — Trust the Path Ahead.
  3. Isaiah 41:10 — You Are Not Alone.
  4. Philippians 4:6–7 — Let Your Heart Find Peace.
  5. Romans 15:13 — Never Lose Hope.
- These are the proposed five-video set; verify translation text and Elijah's approval before publishing.
- Short-form videos: 15–30 seconds, vertical, clean Scripture-centered messaging, link to https://tapsag.shop.
- Initial plan is to create five Shorts, then publish one at a time rather than dumping all five at once.
- Target platforms: Instagram, TikTok, and YouTube Shorts. X and LinkedIn may be considered later.
- Metricool Free limit was reported as 20 post placements per month total; each network placement counts separately.
- Instagram connection previously showed tapsagshop; TikTok business connection showed doas496 (not confirmed as the intended public handle); YouTube connection named “Tapsag” needs account/channel verification.
- Verify the exact destination accounts and content before scheduling. Elijah must approve each publish-ready version. Never auto-publish without explicit approval.

## Priority 2 — Elijah-os Command Center
**Live page:** https://illins1.github.io/Elijah-os/command-center/  
**Repository:** https://github.com/illins1/Elijah-os  
**Path:** command-center/
Purpose: phone-first home-screen briefing and lightweight control center.

- Keep it simple, fast, mobile-friendly, and easy to use on an unreliable connection.
- Preserve the existing dark / gold styling and current layout unless Elijah approves a redesign.
- TAPSAG stays first / flagship.
- Existing areas include Daily Briefing, Metricool, Content / Shorts Studio, sales pipeline, and Capture to Watchlist.
- AI team quick links are available for ChatGPT, Claude, and Perplexity. They only open each service; they do not automatically synchronize assistant context.
- This briefing file is the shared source of project context. Update it when important project decisions or verified statuses change.

## Priority 3 — Mile High AI
- Secondary income project serving the Denver / Front Range area.
- Initial target areas include Englewood, Denver, Arvada, Boulder, Thornton, Longmont, and Aurora.
- Offer concept: mobile-first demo/landing pages and optional monthly AI services such as chatbot, missed-call handling, map visibility, reviews, and video.
- Do not let this project displace TAPSAG as the top priority unless Elijah changes priorities.

## Other project boundaries
- Snipe City, GiftVault, Mushroom Directory, Family Table, and property / REIT research are separate workstreams. Do not mix them into TAPSAG without Elijah's direction.
- Property watchlist focus previously included Englewood commercial opportunities around Hampden Avenue, CityCenter / library area, South Broadway, and industrial areas east of Santa Fe. Treat as research, not commitments.

## Operating rules for every assistant
1. Start by acknowledging this shared briefing and identify which project/task Elijah is asking about.
2. Keep instructions direct and practical. Prefer one clear next action or a short prioritized batch.
3. Do not ask Elijah to repeat information already in this briefing or the current conversation.
4. Distinguish verified facts, prior reported status, assumptions, and recommendations.
5. Do not make external changes, publish, schedule, send messages, spend money, change production settings, or merge/deploy code without Elijah's explicit approval.
6. When changing code, inspect the current repository state first, preserve existing functionality, make the smallest safe change, and report the exact files and commit.
7. When doing research, provide current sources and dates; separate sourced facts from opinion.
8. After a material decision or completed task, provide a short update that Elijah can add to this shared briefing. Do not claim other assistants have been notified automatically.
9. If instructions conflict, ask Elijah. His latest explicit decision takes precedence.

## TAPSAG social publishing standard — website destination required
Effective immediately, every TAPSAG post published on the three launch platforms (YouTube, Instagram, TikTok) must include a clear, working path to https://tapsag.shop. This is a required publishing checklist item, not optional.

- YouTube: put https://tapsag.shop in the video description, preferably near the top; add a pinned comment with the link when appropriate. Confirm the description link is clickable.
- Instagram: keep https://tapsag.shop in the profile website link; captions should clearly say "Visit the link in our bio" (or equivalent). Check that the profile link is present and correct before publishing.
- TikTok: keep https://tapsag.shop in the profile website link when the account's profile-link feature is available; captions/on-screen CTA should direct viewers to the profile link. If the account cannot display a clickable website link yet, do not imply the caption URL is clickable—use a clear profile/search instruction and flag the limitation to Elijah.
- Every video/caption/description must explain the offer in plain language: "Send a photo or video, add Scripture and a personal note, and give someone a meaningful gift." Adapt wording to fit the platform and creative, but retain the meaning.
- Include a direct call to action such as "Create your gift at tapsag.shop." Keep the site URL visible/readable in YouTube descriptions and wherever clickable links are supported.
- Before scheduling or publishing, verify the website destination, profile link, caption/description, and CTA on all three platforms. If a required link is missing or broken, stop and fix it before publishing.
- Nothing publishes without Elijah's approval. OJ owns messaging/captions/CTA; Claude handles technical/social workflow; Elijah makes final approval.

## Operating agreement — keep TAPSAG simple, clean, and aligned
- Elijah's confirmed paid SMS price is **$1.99 per delivery**. Customer pays through Stripe; proceeds go to Elijah's Stripe account. The SMS delivery cost is ordinary overhead already accounted for in the price. Do not reopen pricing, propose revenue splits, or add fees unless Elijah asks.
- Keep the product and launch straightforward. Prioritize a clean customer experience, reliable delivery, and protecting the sender, recipient, and TAPSAG. Do not add complexity or over-engineer.
- Treat Elijah's explicit decisions as settled requirements. OJ, Claude, Perplexity, and any other helper should refer to this shared briefing as the source of truth when available; do not reinterpret or renegotiate settled decisions.
- No production deployment, paid spend, public publishing, or unlocking paid SMS without Elijah's approval. Preserve recipient consent and applicable messaging requirements.



## Product direction confirmed — Dec 14, 2026 (Elijah)
### Keep the flagship TAPSAG gift experience separate from commerce
- TAPSAG.shop's primary purpose remains the original free Scripture-centered gift experience: people can share a photo or video with Scripture and a personal note. Do not turn the flagship gift flow into a sales-first website.
- Preserve the current site design, indigo/gold identity, and familiar gift journey. Do not add a crowded product grid, pop-ups, banners, or multiple competing calls to action.
- A separate, clearly secondary link may eventually point visitors to a seasonal digital-products collection (for example, Scripture calendars, journals, printable games and artwork). The link should feel like a quiet optional destination, not a change to the core TAPSAG promise.
- Treat the digital-products collection as a separate shop/workstream with its own product browsing, product details, checkout and digital delivery. It must not make creating or sending the core gift dependent on buying anything.
- Do not add the public-facing shop button or deploy a storefront route until Claude has reviewed the smallest clean integration option with Elijah. First present a simple placement/mockup and confirm the destination is ready. No redesign or production change without Elijah's approval.
- The five initial draft concepts remain: 2027 Scripture calendar; printable family game-night collection; prayer and gratitude journal; inspirational digital wall-art collection; small-business planner/organizer. They are production candidates, not completed products or approved listings.
- Use the Command Center workspaces for discovery and production. Current limitation: queue data is stored in the browser's local storage; there is no automatic marketplace scanning, shared cloud database, or one-click product generation/publishing.
### Command Center product work — committed and deployed
- Added `command-center/product-discovery/index.html`: research-source shortcuts, opportunity scoring, evidence/source capture, review statuses, and local export/import backup.
- Added `command-center/product-studio/index.html`: production brief builder, product categories/formats, local production queue, status progression, approved-idea handoff and quality gate.
- Added links to both workspaces on the Command Center home page.
- GitHub Pages deployment run 49426892489 completed successfully, including build and deploy jobs. Live pages:
  - https://illins1.github.io/Elijah-os/command-center/product-discovery/
  - https://illins1.github.io/Elijah-os/command-center/product-studio/
- Do not claim the product files themselves have been created yet; the Studio currently organizes briefs and queue status. Actual product assets still require production and Elijah's approval.


## Inbox + social preview cleanup — Dec 14, 2026 (OJ)
### hello@tapsag.shop receiving
- Confirmed public site uses Resend for gift-email delivery; this verifies outbound sending only, not a human-readable receiving inbox. Public contact remains tapsag1940@gmail.com until a real incoming test passes.
- Resend now offers a native Inbox product. Its current guide says the Free plan includes 3 Inboxes, with inbound/outbound Inbox email counting toward 100/day and 3,000/month; a custom-domain Inbox requires adding Resend's exact MX record(s). It can also be connected to Gmail for replies using Resend SMTP.
- Best low-complexity path to evaluate first: create a Resend Inbox for hello@tapsag.shop, then inspect the exact MX instructions in the Resend dashboard. Do not change DNS until we have copied and reviewed the exact records and confirmed the current DNS host. Existing gift sending must remain intact; preserve current SPF/DKIM records and avoid replacing any sending records.
- If the root domain already has an MX provider, Resend's own guidance says do not blindly replace root MX; use a subdomain or forward the address instead. We have not yet verified current public MX records or identified the authoritative DNS host.
- Next owner action: open Resend dashboard → Inboxes / Receiving, create or inspect the hello@ inbox and copy its exact domain verification/MX instructions. Then identify the domain's DNS host (Netlify only if tapsag.shop is actually using Netlify DNS). Add only the provider's exact required records, run a test from an unrelated external mailbox, and verify receipt/reply. Until that passes, keep tapsag1940@gmail.com as public contact.
- Official current references: https://resend.com/guides/email/custom-domain-email-without-mailbox and https://resend.com/features/inbound
### Social preview cleanup
- Inspected the current homepage source and actual `og-gift.png` asset. The image is the approved modern indigo/gold TAPSAG art reading “Share a Verse with someone you love” and showing tapsag.shop; it is not the old legacy artwork.
- The homepage metadata had no `og:url`; image URL had no cache-busting version. Updated root `index.html` with `og:url`, `og:image:secure_url`, `og:image:type`, versioned image URL `og-gift.png?v=20261214`, and X image alt text. Commit: `2cd442cf4a4b0c8d4eb6ba017b13121251d06b04`.
- Remaining verification: wait for Netlify deploy to complete, inspect the live HTML and image response, then request a fresh X/Twitter scrape and test a new share. Old already-published posts may retain their cached card.

## Map pack + assistant demos — Dec 16, 2026 (Claude)
- 28 local demo pages load `kit/kit.js`: tappable map pack illustration (opens a Google Maps search) and a try-it assistant. The assistant is scripted, not live AI; nothing is sent or saved. The map picture is an example, not a ranking.
- New `command-center/page-builder.html`: build a page for any business, preview it, send or save the file. It does not publish by itself.


## Social launch production — Dec 16, 2026 (OJ)
- Rechecked Metricool brand Tapsag.shop (ID 6841557; America/Denver): connected labels are Instagram tapsagshop, TikTok doas496 and YouTube channel ID UCSbg3zxT5kVK-RJQlBKFmEA. These identifiers still require Elijah's confirmation as the intended public destinations.
- Checked scheduled posts for Dec 16–23, 2026: none are currently scheduled.
- Prepared four follow-on Shorts scripts and platform-specific copy in `command-center/social-launch/README.md`: Proverbs 3:5–6, Isaiah 41:10, Philippians 4:6–7 and Romans 15:13. The original Psalm 118:24 post is the first campaign item already reported published on Dec 12.
- The new pack contains voiceover reflections, scene beats, titles, captions, tracking URLs and a publishing checklist. These are production-ready drafts, not finished video files.
- No new videos have been rendered, no Metricool drafts/schedules have been created, and nothing has been published. Account destination confirmation, KJV display-text approval and Elijah's final approval remain required.


## Universal Opportunity Intelligence System — Dec 16, 2026 (Elijah approved)
- This is a permanent standard across the Command Center: every serious prospect, demo, niche, property / investment watchlist item, church / nonprofit, local business, product idea and new opportunity should have a NotebookLM-ready research package.
- Workflow: Capture → Niche + local market research → Individual opportunity dossier → Evaluate evidence / risks / fit → Build demo / video / proposal → Contact → Track follow-up and next action.
- Each niche research package covers industry structure, local market conditions, customers and buying behavior, competitors and published pricing, digital presence, AI / automation opportunities, financial feasibility, risks / regulations, source bibliography and a prioritized action plan.
- Each individual dossier records verified company / property facts, location, contact details supplied by Elijah or public business sources, website and online presence, competitor comparisons, opportunity gaps, demo links, video / proposal assets, outreach history and next action.
- Research must include source URLs, publisher and date; distinguish verified facts from estimates, assumptions and open questions. Never invent rankings, revenue, availability, integrations or business facts.
- NotebookLM readiness means producing organized Markdown / source documents for the user to add to NotebookLM. Do not claim a notebook was created or populated unless the actual NotebookLM action occurred.
- New workspace: https://illins1.github.io/Elijah-os/command-center/opportunity-intelligence/ . It is linked from the Command Center navigation as “Intel”.
- The workspace currently creates local-browser dossiers, exports individual Markdown source documents and a combined library, and supports JSON backup / restore. Browser-local storage is device-specific; it is not yet a shared cloud database or automatic research crawler.
- Pilot: iAuto, an automotive dealership prospect Elijah personally visited. Verify the business card, contact details, exact dealership identity and original demo URL before outreach. The existing starter brief is a research scaffold, not completed research. Clearly label scripted demo features versus live AI or connected dealer systems.
- Preserve project boundaries and priority: TAPSAG remains first; Mile High AI prospects and property / REIT watchlist stay separate workstreams. Watchlist opportunities can graduate into the active sales pipeline without losing their dossier.
- Nothing sends, publishes, spends, or deploys externally without Elijah's approval. GitHub Pages deployment status must be checked after commits; a commit alone is not proof the live page updated.


## iAuto pilot — researched package assembled Dec 16, 2026 (OJ)
- Identified the exact prospect from the existing Mile High AI audit: iAuto LLC, 4400 S Broadway, Englewood, CO 80113; official website https://www.iautodealers.com/; public sales phone 720-707-4177; existing preview https://illins1.github.io/Elijah-os/iauto/.
- Added complete research / sales / NotebookLM source dossier: `command-center/opportunity-intelligence/iauto-llc-dossier.md`. Includes official website capabilities, local competitor examples, third-party inventory/review snapshots, customer journey hypotheses, discovery questions, existing demo audit, pilot scope, draft pricing, security/privacy guardrails, 30-day pilot plan, two-minute video script, follow-up SMS, in-person call guide, NotebookLM instructions and source register.
- Key positioning: do not sell iAuto a replacement website. It already has inventory, finance application, quote / offer and test-drive pathways. Explore improving missed-call / after-hours inquiry capture and sales-team handoff.
- Existing preview is explicitly not live: form does not send/save; assistant conversation is scripted; no live AI, phone/SMS, inventory, CRM/DealerCenter, lender, calendar or notification integrations. Keep these limitations clear.
- Important safety/compliance boundary: the dealership finance application collects highly sensitive personal and financial information. Initial pilot should not collect or access SSNs, dates of birth, driver's licence, income, credit or lender data. Review FTC Safeguards Rule, vendor oversight, privacy and SMS consent before any production integration.
- Draft $297 setup / $297 monthly pricing is a discussion anchor only, not an approved iAuto quote; scope and actual systems must be established first.
- NotebookLM package is prepared as a source document and instructions. No NotebookLM notebook has been created or populated automatically.
- Outreach still requires Elijah to confirm the representative's name and direct mobile number from the business card. Public dealership number is not assumed to be the representative's cell. No text has been sent and no meeting booked.
- Workspace now links directly to the iAuto dossier. All code and documentation commits are on the repository default branch; GitHub Pages live deployment still needs verification.


## Prospect discovery to active Pipeline bridge — Dec 16, 2026 (ChatGPT)
- Inspected the live repository before changes. Existing opportunity-intelligence workspace was already present, but its dossiers were browser-local only; main Pipeline was a hard-coded prospect array; Sales records were browser-local. Google Maps business discovery explicitly showed No feed connected. The /scrape command in MHAI_SYSTEM_PROMPT.md was a prompt/skill reference, not proof of an active deployed crawler.
- Added a shared same-origin browser-local lead intake bridge: manual verified lead entry and CSV import into mhai_discovered_leads_v1; main Pipeline and Sales load these records on next page refresh. Captures website presence, public contact details, source URL, review rating/count, form/contact-path checks, evidence notes and a transparent provisional opportunity score.
- Missing website is explicitly flagged as No website found only when the website field is blank in a submitted record; all other unknowns remain unknown. CSV importer supports common business-name, website, phone, rating, review-count, category, city and source URL column variants.
- This is NOT an automated scraper or shared cloud feed. No active crawler, Google Places API key, Supabase backend or scheduled n8n job was found in this repo. The UI reports this honestly and accepts exports from a future authorized discovery source. No paid services or external messages are triggered.
- Next infrastructure requirement for continuous discovery: approve/configure a source/API and credentials (Google Places or another permitted directory source), a server-side scheduled worker, durable shared storage, deduplication and website verification. Never scrape prohibited sources or bypass access controls/terms. TAPSAG remains separate and first.

## TAPSAG social execution update — Dec 17, 2026
- Created three Metricool Instagram Reel drafts for Dec 17–19 at 10 AM Mountain. Each is a draft with auto-publish disabled; none is published.
- Planner links: Today Is a Gift https://app.metricool.com/planner/calendar?blogId=6841557&openWithPostUuid=5712600182513287925 ; Courage Over Fear https://app.metricool.com/planner/calendar?blogId=6841557&openWithPostUuid=-6401551323082111319 ; A Blessing for You https://app.metricool.com/planner/calendar?blogId=6841557&openWithPostUuid=-9096279539961279817 .
- Four new 1080x1920 Video Box previews passed review. Free review MP4s completed for Courage Over Fear and A Blessing for You. Two other draft renders are blocked by free-workspace capacity. Existing Dec 12 Today Is a Gift MP4 can be reused.
- Creative Claw balance is 0 credits. Full-quality export is paid; no credits were bought. Draft export is free and lower quality (15 fps).
- Before TikTok/YouTube drafts, Elijah must confirm connected destinations: TikTok doas496 and YouTube channel UCSbg3zxT5kVK-RJQlBKFmEA. Do not publish or auto-publish without Elijah's approval.

## TAPSAG public-site launch check — Dec 17, 2026
- Public homepage https://tapsag.shop/ loads. Public copy shows photo/video Scripture gifts, free email and social-DM sharing, a 20-second video limit, and SMS Coming Soon.
- The same public page exposes a $1.99 Stripe payment block in the SMS section despite SMS being labeled Coming Soon. Confirm the payment action is disabled or clearly unavailable until SMS is ready; do not collect payment for an unavailable channel.
- Public report/contact email shown is tapsag1940@gmail.com. Elijah should confirm this is intentional or align it with the verified TAPSAG domain sender.
- This was a page-content inspection, not an end-to-end form or payment test. Recheck production moderation, owner controls and Cash App receiving/payout before broad launch.
