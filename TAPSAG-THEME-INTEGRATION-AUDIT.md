# TAPSAG Theme System — Integration Audit (Read-Only)

Audit date: 2026-12-09
Source repository: `illins1/tapsag-shop`
Source branch inspected: `main`
This document records existing code. It does not change TAPSAG production.

## Existing implementation confirmed
- `netlify/functions/get-theme.js` is a public read-only GET endpoint. It accepts a validated slug (or `default`) and reads `theme-<slug>` from the shared Netlify Blobs store. A read failure intentionally falls back to `{ slug, bg: null }` so a background problem does not break the public page.
- `netlify/functions/set-theme.js` is a POST endpoint protected by the `OWNER_KEY` Netlify environment variable. It compares the supplied key using a timing-safe digest comparison. It can clear a theme or save a base64 JPEG, PNG, or WebP data URI.
- `set-theme.js` limits the encoded background string to 900,000 characters (roughly 650 KB).
- `netlify/functions/_store.js` uses the Netlify Blobs store named `tapsag-gifts`, first trying explicit site ID/token configuration and then Netlify's automatic Lambda connection.
- Theme records are stored as JSON under `theme-<slug>`; the saved record contains slug, name, background data, and updated timestamp.

## Implications for the Design Studio
1. Reuse this established theme read/write path; do not create a competing theme key or separate default-background mechanism.
2. The existing Blobs store is persistent storage, but the current implementation is not yet a full media library.
3. The current write endpoint stores one current background per slug. It does not implement a version history, named asset library, restore points, background video, or a thumbnail pipeline.
4. The current endpoint accepts only JPEG/PNG/WebP data URIs and has a roughly 650 KB encoded-size ceiling. The Design Studio must not promise arbitrary-size uploads or video until a separate, tested media-storage design exists.
5. The owner key must remain server-side and must never be committed or hard-coded in frontend code. Prefer an authenticated owner session or a tightly controlled owner-only request flow; never put a secret into a public campaign page.
6. The public GET endpoint should remain read-only. Public visitors must never receive a capability to write theme data.
7. Before extending the theme API, inspect the existing TAPSAG page code that calls these endpoints and test the current background behavior on mobile.

## Safe next implementation
- First add owner-only preview and an asset metadata/history model without changing the live endpoint.
- Decide whether history is stored as versioned Blobs keys (for example, a bounded history index per slug) and define retention/restore behavior.
- For larger media or video, use an explicitly configured persistent object-storage approach with size/type validation and CDN delivery; do not push large binary assets into Git.
- Add tests for missing/wrong owner authorization, malformed slugs, invalid MIME/data URI, oversize payloads, clear behavior, storage failures, and public read-only behavior.
- Only after review should any changes be proposed to `tapsag-shop`. Production changes require Elijah's separate explicit approval.

## Source files inspected
- `netlify/functions/get-theme.js`
- `netlify/functions/set-theme.js`
- `netlify/functions/_store.js`
