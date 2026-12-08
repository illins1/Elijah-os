# Elijah-os — Shared AI Team Briefing
**Last updated:** December 8, 2026  
**Owner / final decision-maker:** Elijah

## How the team works
- **OJ (ChatGPT):** strategy, priorities, hooks, scripts, captions, hashtags, planning, review, and coordination.
- **Claude:** technical implementation, coding, automation, debugging, and architecture.
- **Perplexity:** external research, source checking, market and competitor research, and current information.
- **Elijah:** owns the projects and makes final decisions. Nothing is published, deployed to production, spent, or sent on Elijah's behalf without his explicit approval.

These assistants do **not** automatically share chats or memory. This document is the shared project context. At the start of a new assistant session, Elijah should paste this briefing or the relevant sections and ask the assistant to read it before proposing changes. After important decisions, update this file so the team stays aligned. Do not assume another assistant has seen a conversation unless Elijah says so.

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
- Still-open or not yet confirmed: Stripe end-to-end test; Netlify OPENAI_API_KEY / image-moderation setup; OWNER_KEY / owner-only background controls; Twilio A2P and phone/SMS setup. SMS is intentionally marked “Coming Soon” until approved and ready.
- Do not claim an open item is complete without a fresh test or explicit confirmation from Elijah.
- Netlify site previously identified as profound-bunny-f537d5; deploys from the main branch. Avoid paid services unless Elijah approves.

### Social content and publishing
- First content theme: Psalm 118:24 — “Today Is a Gift From God.”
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