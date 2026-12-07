# TAPSAG Friday Launch Plan

**Target:** Friday, December 11, 2026 — 9:00 AM America/Denver  
**Owner/approver:** Elijah  
**Operating rule:** Nothing publishes, spends money, changes account ownership/connections, or changes the live design without Elijah's explicit approval.

## Launch goal
Launch the Scripture Edition first: send a photo or video with a Scripture verse and personal note as a gift. Keep the existing indigo/gold visual identity and current gift flow. Keep SMS marked **Coming Soon** until its provider and end-to-end test are complete.

## Verified from connected services on December 6
- Metricool brand **Tapsag.shop** is connected.
- Connected networks currently show Instagram handle `tapsagshop`, TikTok account `doas496`, and a YouTube channel ID.
- Metricool timezone is `America/Denver`.
- An Instagram post exists as a **draft**, dated Dec 6 at 10:00 AM, with media and caption. It is not approved for publishing and its scheduled time is now past; review and reschedule it on launch day. Auto-publish is off.
- The brand kit folder exists at `tapsag-brand-kit/` and includes avatar, square post, vertical Story/Short cover, vertical video-frame template, YouTube banner, and a ZIP archive.
- Brand specifications: background `#211F3A`, card `#2B2849`, gold `#D8B656`, light gold `#F0D580`, cream `#F6F1E3`; Cormorant Garamond headlines; Inter body.
- Existing website uses the same indigo/gold palette and Cormorant Garamond/Inter fonts. Preserve its current design.
- Photo and video gift tests have been reported successful by Elijah. Do not repeat them without a specific failure.
- SMS/Twilio remains intentionally unavailable/Coming Soon.

## Before Friday — preparation only
1. Keep all five supplied brand assets and the ZIP together; do not generate replacements unless an asset is missing or Elijah asks.
2. Prepare five short-form scripts, captions, platform-specific descriptions and hashtags. Faith-based, clean content only.
3. Prepare a consistent profile checklist for Instagram, TikTok and YouTube: avatar, bio, tapsag.shop link, correct handle/channel.
4. Keep the Metricool Free plan limit in view: 20 posts/month total; each network placement counts separately.
5. Root index had no Open Graph/Twitter card metadata. Add consistent TAPSAG share title, description and current brand-kit image metadata. Gift-link-specific previews still need a real X test; social platforms may cache old cards, so refresh/re-scrape after deployment.
6. Code review shows Stripe checkout is specifically the paid SMS-delivery path and is server-disabled unless SMS_ENABLED=true. Keep SMS Coming Soon; do not enable it before Twilio and payment/webhook tests. This is not the normal free email-gift flow.
7. Verify Netlify `OPENAI_API_KEY` moderation and `OWNER_KEY`. Important: code currently allows moderation checks to be skipped when OPENAI_API_KEY is absent. Treat a confirmed moderation key as a launch gate before accepting public uploads. Never expose, copy, or commit secret values.
8. Confirm public launch pages, email delivery, recipient view, and mobile experience. Photo/video success already reported; only investigate regressions.
9. Keep the old Dec 6 Metricool draft unpublished. On Friday, review its creative and update its date/media/caption only after Elijah approves.

## Friday, Dec 11 — launch session
**9:00 AM MT:**
1. Confirm Wi-Fi, account access and that no account recovery/security block remains.
2. Open the existing brand kit assets; apply approved avatar/banner/bio changes in each social app as needed.
3. Confirm the correct YouTube channel and decide whether TikTok should be renamed/reconnected to `tapsagshop`. Do not disconnect or change ownership without explicit approval.
4. Elijah records or approves 3–5 vertical Shorts. Use the supplied vertical template/cover. OJ prepares final captions, descriptions and hashtags.
5. Review each platform placement in Metricool. Schedule only after Elijah approves each creative, caption, platform and date/time. Nothing auto-publishes without approval.
6. Confirm first live gift journey and Stripe status before directing broad traffic.

## E-commerce follow-on (separate phase)
Build a separate storefront experience using the same TAPSAG design system, typography, colors, logo, header/footer and mobile-first layout. The only intentional front-end difference is a product-card/catalog and cart/checkout experience. Start with digital products (e.g. Scripture prints, 2027 calendars, prayer journals and ebooks). Keep it separate from the proven gift flow, test checkout, delivery and refunds, and do not launch until Elijah approves. Do not let storefront work delay the Scripture Edition launch.

## Current open items
- Instagram account security/verification recovery (Elijah-reported).
- TikTok public handle/account alignment.
- Confirm YouTube channel is the intended TAPSAG channel.
- Replace/repair old social share-preview imagery where it still appears.
- Stripe/Twilio checkout is for the currently disabled SMS path; keep disabled until SMS is ready.
- Verify moderation key and owner lock configuration in Netlify; missing OPENAI_API_KEY currently causes moderation to be skipped.
- Final review of current Metricool draft and new Short assets on Friday.
- Twilio/SMS stays Coming Soon.

## Guardrails
- No paid upgrades or purchases before Elijah confirms funds and approves.
- No redesign or logo replacement.
- No publishing or auto-publishing without Elijah approval.
- Do not advertise SMS as available.
- Keep TAPSAG first; keep Mile High AI and other projects separate.
