# Delivery Audit & Evidence Ledger

**Date:** 2026-12-20  
**Branch:** `feat/brand-portfolio-transformation`

## 1. Evidence Ledger (Every Verified Claim & Source)

| Claim | Source / Verification Method | Status |
| --- | --- | --- |
| ComboKid Software Engineer (Mar 2024 – Sep 2026), Milestone Track (Next.js, Django/Python, OCR, GPT), ComboKid Mobile (Flutter, Firebase, Node.js proxy), AIUB BSc CSE 3.91/4.00 | `public/cv.pdf` + `src/content/site.js` | Verified |
| `spokenenglishgpt.com` live (HTTP 200), SvelteKit 5, Drizzle/Postgres, Gemini, UploadThing, Meta CAPI, Paraglide | Playwright live visit + `spoken-english-gpt/package.json` + `README.md` | Verified |
| `shinghoo.com` live (HTTP 200), Next.js 16, MongoDB unique partial index, Steadfast courier, deterministic Meta CAPI | Playwright live visit + `shaver/package.json` + `README.md` | Verified |
| `shathi.app` live (HTTP 200), Cloudflare Workers + Hono + D1 + Queues + Cron + Meta Cloud API, 60+ test files, 110-fixture parser benchmark, Flutter app (`shathi-app`) | Playwright live visit + `whatsapp-ai-reminder/package.json` + `README.md` + `shathi-app/README.md` | Verified |
| `english-tinglish.vercel.app` live (HTTP 200), SvelteKit 5, MongoDB, Bunny TUS, Resend, Google OAuth, 92 test files / 521 passing Vitest tests (2026-07-18 baseline) | Playwright live visit + `custom-ielts/package.json` + `README.md` | Verified |
| `tools-to-find.vercel.app` currently returns HTTP 402 (Deployment Paused) | Playwright live visit (Dec 20, 2026) | Verified (marked as Paused; earlier verified screenshot retained) |
| `ai-queue-master` CWS: 5.0 (3 ratings), 10 current users, updated Nov 29, 2026; WXT + Svelte 5 + IndexedDB + ExtensionPay | Playwright live CWS visit + `ai-queue-master/README.md` | Verified (historical 1,450 install claim excluded as unverified on public CWS) |
| `bookmark-explorer-pro` CWS: 5.0 (1 rating), updated Nov 18, 2026; `chrome.bookmarks` + ExtensionPay | Playwright live CWS visit + `explorer-bookmark-extension/README.md` | Verified |
| `web-page-editor-exporter` CWS: 18 users, updated May 17, 2026; zero-build MV3 + Playwright Chromium tests | Playwright live CWS visit + `web-page-edit-export/README.md` | Verified |
| `axinofy.com` & `axinofy.com/moonpace` live (HTTP 200); co-founded with Al Amin Bhuiyan; Moonpace Rust/Next.js/MV3 + upstream X For You Apache-2.0 reference | Playwright live visit + web search + `axinofy/README.md` + `x-engine/README.md` | Verified |
| `agent-clipper` built on AutoClip (Jad Ghazi, MIT), 20+ typed tools, MCP server, 18 timeline ops, verified on synthetic/spoken test audio only | `agent-clipper/README.md` | Verified |
| `khelivo` (`ai-game-studio`) WebView2 Windows launcher + Node orchestrator + Godot/Pixelorama MCP | `ai-game-studio/README.md` + `PRODUCT.md` | Verified |
| `proof-mint-nine.vercel.app` live (HTTP 200), public repo, x402 + Hedera Agent Kit | Playwright live visit + `proof-mint/README.md` | Verified |
| `altaaqa-foods.vercel.app` & `arosee-ecommerce.vercel.app` live (HTTP 200) | Playwright live visit | Verified |

## 2. Contact Form Root-Cause Fix
- **Previous bug:** `ContactForm.jsx` passed `env: process.env` to `hasEmailJsConfig(env)`, which fails in Next.js client bundles because `process.env` is not dynamically populated—only literal `process.env.NEXT_PUBLIC_*` accesses are inlined at build time.
- **Fix implemented:** Added `getPublicEmailJsConfig()` using direct literal `process.env.NEXT_PUBLIC_EMAILJS_*` property accesses, PLUS a first-party `/api/contact` Next.js Route Handler with server-side validation, honeypot spam filtering, IP rate limiting, optional Resend delivery, EmailJS fallback, and `mailto:` + copy-email fallback.

## 3. Deployment & Remaining Configuration
- Set `NEXT_PUBLIC_SITE_URL=https://rhymerubayet.vercel.app` (or custom domain) in Vercel.
- Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Vercel for first-party contact delivery (and/or `NEXT_PUBLIC_EMAILJS_*` for EmailJS fallback).
- Review and apply `docs/github/PROFILE_README.md` to `rubayet211/rubayet211` when ready.
