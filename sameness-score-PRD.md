# Sameness Score — Product Requirements Document

**Version:** 0.1 (weekend build)
**Owner:** You
**Status:** Draft for build
**One-liner:** Paste your landing page. We tell you how generic it is — and show you the strangers whose sites say the exact same thing.

---

## 1. Summary

Sameness Score is a single-page web tool. A visitor enters a URL; we scrape that page live, analyze its copy and structure against a pre-built corpus of a few thousand real landing pages, and return three things:

1. A **Sameness Score** (0–100) — how indistinguishable the page is from the herd.
2. A list of **infractions** — the specific clichés the page is guilty of (the gradient hero, "We're on a mission to…", fake urgency, AI-slop phrasing).
3. The **receipts** — 5 real, live websites that independently wrote almost the same thing.

The score and infractions are a one-LLM-call gimmick that anyone can clone. The receipts are the moat: they require a corpus you've already scraped and indexed, and they're the "wait, *what*" moment that makes people share.

## 2. Problem & insight

Public-facing startup/product pages have converged on a near-identical template: same hero structure, same six phrases, same social-proof beats. Everyone suspects this; nobody can *prove it about their own site* in five seconds. The tool turns a vague cultural gripe into a personalized, screenshot-able verdict.

## 3. Goals

- **Primary:** Ship a viral-capable, finished web app in a weekend.
- The result must be **screenshot-first** — the shared image carries the whole idea, no caption needed.
- A visitor should go from URL → verdict in **under 12 seconds**.
- Every result has a **built-in "try yours"** loop.

### Non-goals

- Not an SEO tool, not a real audit, not a CRO product. It's a mirror, not a dashboard.
- No accounts, no login, no persistence of user data beyond ephemeral caching.
- No "fixing" the page (a tempting v2; explicitly out of scope for launch).

## 4. Target users

Anyone with a website or a competitor's website they want to dunk on. No niche assumed. Founders and indie hackers are the seed audience (they'll post their own scores because self-deprecation reads as in-on-the-joke), but the tool works on any company a stranger recognizes.

## 5. Core user flow

1. Land on the intake screen. The thesis is visible immediately: a drifting stack of near-identical wireframe pages behind a single oversized input.
2. Paste a URL, hit **Run it through the machine**.
3. A scan passes over the screen (the "copier" running). ~4–10s.
4. The **specimen sheet** reveals: score stamp, edition number, infractions, the Sameness Fingerprint, and the fanned stack of 5 matching sites.
5. CTAs: **Share verdict** (downloads/links the result card), **Run another**.

## 6. Functional requirements

### 6.1 Intake
- Accepts a URL with or without scheme; normalizes to `https://`.
- Validates reachability before charging a scrape; friendly error states (see Copy, §9.5).
- Rate-limit per IP to protect credits during a viral spike (e.g., 5 runs / 10 min).

### 6.2 Live analysis
- Scrape the submitted URL via Firecrawl (basic scrape, markdown output).
- Extract structured fields with our own LLM call: `headline`, `subhead`, `primary_cta`, `secondary_cta`, `value_props[]`, `social_proof[]`, `detected_phrases[]`.
- Compute the Sameness Score (§7).
- Match against corpus to retrieve the 5 nearest neighbors (the receipts).
- Generate the infractions list and the deadpan verdict copy.

### 6.3 Result / specimen sheet
- Render score as a stamped grade with a verbal band (e.g., 81–100 = "INDISTINGUISHABLE").
- "Edition No. N of an identical run" — N = number of corpus + cached pages sharing the dominant cluster.
- Infractions: each is a named cliché with a one-line deadpan citation.
- **Sameness Fingerprint**: a generated barcode/halftone strip, deterministic from the page's phrase-cluster vector, captioned with how many other sites share the pattern.
- Receipts: 5 cards, shown as a fanned stack of carbon copies; each links out (link, never mirror).
- A **Share verdict** action produces a 1200×630 OG image of the specimen card.

### 6.4 Caching
- Cache results keyed by normalized URL (TTL ~7 days). Popular sites get pasted repeatedly during a spike; never re-scrape a cache hit. This is the single biggest credit protector.

## 7. Scoring methodology (v1, deliberately simple)

The score is a weighted blend, normalized to 0–100:

- **Phrase overlap (50%)** — cosine similarity of the page's phrase-embedding to its nearest corpus cluster centroid. High similarity = high sameness.
- **Cliché hits (30%)** — count of matched entries from a curated cliché lexicon (e.g., "on a mission", "trusted by", "the future of", "10x", "effortless", "supercharge"), normalized.
- **Structural conformity (20%)** — presence/order of the canonical beats (hero → logos → 3 value props → testimonial → pricing → CTA), detected from the markdown.

Tune the band thresholds by eye on ~50 known sites before launch. The score doesn't need to be "correct" — it needs to be *legible and funny*. Bias toward harsh; harsh scores get shared.

## 8. Data & corpus pipeline (Firecrawl)

### 8.1 Corpus build (one-time, pre-launch)
- Source ~5,000 landing-page URLs from public directories (Product Hunt, YC, indie-hacker lists, "startups" directories).
- **Scrape basic** (1 credit/page) → markdown. Do extraction with your *own* LLM, not Firecrawl's JSON mode, to conserve credits.
- Extract the same fields as live analysis; embed `headline + subhead + value_props`.
- Cluster embeddings (k-means or HDBSCAN); store vectors + metadata for nearest-neighbor lookup.

### 8.2 Credit budget (against ~50,000 available)

| Phase | Volume | Cost/unit | Credits |
|---|---|---|---|
| Corpus build | 5,000 pages | 1 (basic) | ~5,000 |
| Live traffic | per visitor URL | 1–5 | remainder |
| Buffer / retries | — | — | hold ~5,000 |

Reference facts to plan around: a basic scrape is **1 credit/page**; turning on JSON/LLM extraction adds ~4 (≈**5 credits/page**); bot-protected "stealth" routing is **~5×**. Doing extraction locally keeps the corpus at ~5k credits and leaves the bulk (~40k) for live runs — thousands of visitors before you'd top up. Note Firecrawl credits don't roll over on monthly plans, so this is a use-it-now resource.

### 8.3 Legal / ToS posture
- Scrape only public pages; respect `robots.txt`.
- Output is **transformative** — scores, phrase extracts, links. Never mirror or republish full page content.
- Receipts show domain + the matching phrase + an outbound link, nothing more.

## 9. Design — the part that has to not look normal

> Design lead's note: the product is *about* sameness, so the worst possible outcome is a generic SaaS look. The whole identity is built on one idea — **duplication** — and deliberately avoids the current AI-design defaults (cream + serif + terracotta; near-black + acid accent; broadsheet hairlines).

### 9.1 Concept

**"The Bureau of Sameness."** The site is a deadpan government-issue inspection office that runs your page through a **mimeograph / duplicating machine**. The visual world is the *spirit duplicator / photocopier*: registration crop marks, blueprint grid, toner, halftone, and — critically — **ink degradation**. The more generic your page, the more the display type physically degrades, as if photocopied one too many times. The result is delivered as a stamped **specimen sheet**.

This is the aesthetic risk and it's justified by the brief: degradation *is* duplication, which *is* the product's entire thesis.

### 9.2 Color tokens

```
--paper      #E7E9E0   /* cool newsprint, not warm cream */
--toner      #1B1A17   /* warm carbon black — body text */
--ditto      #574A9E   /* MIMEOGRAPH VIOLET — the signature ink, used everywhere */
--ditto-2    #8A7FC4   /* faded second-pass violet — degraded/repeated layers */
--reg-red    #C8412B   /* registration-mark red — used ONLY for the stamp/alarm */
--grid       #C9CCC0   /* hairline grid / halftone grey */
```

Spend the boldness in one place: mimeograph violet is the house ink; registration red appears *only* on the score stamp and hard-fail states. Everything else stays quiet.

### 9.3 Typography

Three roles, chosen to read like an inspection document, not a startup:

- **Display:** `Redaction` (production) — a typeface literally designed around photocopy ink-gain, shipping in progressively degraded weights (10 → 100). The page maps your Sameness Score to a heavier, more degraded Redaction weight. *Fallback for the mockup / if Redaction isn't loaded:* a slab serif (`Zilla Slab`) with an SVG ink-gain filter that fakes the same toner-spread effect.
- **Body / UI:** `Space Grotesk` — technical, slightly mechanical, no startup softness.
- **Utility / data / stamps:** `Space Mono` — for edition numbers, registration labels, fingerprint captions, infraction codes.

### 9.4 Layout & signature

```
INTAKE
┌─ ✛ ─────────────────────────────────────── ✛ ┐
│  THE BUREAU OF SAMENESS          [ blueprint  ]│
│                                  [ grid bg     ]│
│   ░░ faint drifting stack of identical ░░       │
│   ░░ wireframe landing pages ░░                 │
│                                                 │
│   FEED A URL INTO THE MACHINE                   │
│   [ https://…                 ] ( RUN IT ▸ )    │
│                                                 │
│  est. 2026 · filings: 4,098 specimens processed │
└─ ✛ ─────────────────────────────────────── ✛ ┘

RESULT (specimen sheet)
┌─ ✛ ───────── SPECIMEN No. 4098 ──────────── ✛ ┐
│  VERDICT            ┌───────────────┐          │
│  acme.com           │   87 / 100    │  ← stamped│
│                     │ INDISTINGUISH-│  in red   │
│                     │     ABLE      │           │
│                     └───────────────┘           │
│  Edition 4,098 of an identical run.             │
│                                                 │
│  INFRACTIONS                                    │
│  §1  "We're on a mission to…"   shared by 612   │
│  §2  gradient hero              shared by 1,204 │
│  §3  "trusted by"               shared by 880   │
│                                                 │
│  SAMENESS FINGERPRINT                           │
│  ▌▍▌▎▌▌▍▎▌▍▌▎▌▌▎▍▌  (this pattern: 312 sites)   │
│                                                 │
│  RECEIPTS — sites that sound like you           │
│  [card][card][card] ← fanned carbon copies      │
│                                                 │
│  ( SHARE VERDICT )   ( RUN ANOTHER )            │
└─ ✛ ───────────────────────────────────────  ✛ ┘
```

**Signature element:** the **Sameness Fingerprint** — a barcode/halftone strip generated deterministically from the page's phrase-cluster vector. It looks unique, which is the joke: it's the proof you're a clone. It doubles as the centerpiece of the shareable OG image.

### 9.5 Motion

- **Scan-line reveal:** on submit, a horizontal "copier" bar sweeps the viewport; the specimen sheet develops behind it.
- **Degradation:** the score number and headline settle into a heavier Redaction weight (or stronger SVG ink-gain) the higher the sameness — the type literally smudges.
- **Carbon settle:** the 5 receipt cards drop into a fanned stack.
- Everything respects `prefers-reduced-motion` (cut the scan + smudge, keep instant state).

### 9.6 Copy voice

Bureaucratic deadpan. The interface is a tired inspector who has seen this exact page 4,000 times.

- Submit button: **Run it through the machine**
- Loading: *Developing specimen…*
- Score band labels: `DISTINCT` / `DERIVATIVE` / `FAMILIAR` / `INDISTINGUISHABLE`
- Empty/error (unreachable URL): *Specimen rejected. The machine couldn't read this page — check the URL and resubmit.*
- Footer: *Filed under: indistinguishable.*

Active voice, sentence case, no exclamation marks. The humor comes from flat delivery, not jokes.

### 9.7 Accessibility floor

Responsive to mobile (the share target is mobile); visible keyboard focus rings (in violet); reduced motion honored; color contrast checked (toner-on-paper passes; violet used for non-text-critical structure or with sufficient weight); the fingerprint and score have text equivalents for screen readers.

## 10. Technical architecture

- **Frontend:** Next.js (App Router) + Tailwind, deployed on Vercel. Server route handles scrape + analysis so keys stay server-side.
- **Scraping:** Firecrawl scrape endpoint (basic).
- **LLM:** one extraction call + one verdict-copy call per run (any provider).
- **Corpus store:** a vector index (e.g., a hosted pgvector or a lightweight local index loaded at boot for ~5k vectors).
- **OG image:** Next.js OG image generation (`@vercel/og`) rendering the specimen card server-side.
- **Cache:** KV/Redis keyed by normalized URL, 7-day TTL.

## 11. Success metrics

- Share rate (share-image generations ÷ completed runs) — the north star.
- Runs per session and return visits to the URL.
- % of runs that are someone's *own* domain vs. a third party.
- Credit burn per 1,000 runs (watch for stealth-mode triggers inflating cost).

## 12. Risks & mitigations

- **Credit blowout under load** → aggressive URL caching, per-IP rate limit, basic-scrape only, hold a 5k buffer.
- **Stealth/bot-protected sites costing 5×** → detect failures and degrade to a "couldn't read this one" state rather than retrying into the stealth path.
- **A target site objects** → only public pages, robots respected, transformative output, link-don't-mirror; provide an opt-out/remove path.
- **Score feels random** → calibrate bands on ~50 known sites; keep methodology legible so the verdict feels earned.
- **It's a one-day novelty** → the corpus + fingerprint give re-share value and a credible v2 (retarget the same engine at "Roast my README" or "How AI-slop is this?").

## 13. Weekend milestones

- **Sat AM:** Corpus URL list + Firecrawl scrape job running; extraction + embedding pipeline.
- **Sat PM:** Clustering + nearest-neighbor lookup; scoring function; calibrate bands.
- **Sun AM:** Frontend — intake + specimen sheet to the design spec; scan/degradation motion.
- **Sun PM:** OG image generation, caching, rate limit; run on 20 famous sites; polish; deploy.

## 14. Launch

Run it on 20 well-known startups first and post the **leaderboard of the most generic** as the hook. Drop the link under it. The leaderboard is the bait; "try yours" is the loop; the OG fingerprint card is the engine.

## 15. Future (post-launch, out of scope now)

- "Fix it" mode (suggest distinct rewrites).
- Engine retargets: READMEs, app store listings, LinkedIn bios, VC theses.
- A public hall of the most-indistinguishable pages.
