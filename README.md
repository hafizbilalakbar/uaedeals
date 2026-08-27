# UAE Deals

**UAE Community & Opportunity Network** — a WhatsApp-based Buy & Sell advertising and community network that connects UAE buyers and sellers through category-based, emirate-organized WhatsApp communities.

UAE Deals is a single-page application (SPA) built with **React 18 + Vite**. It is currently a **static, frontend-only product** with a `localStorage`-backed data layer and a full admin dashboard. There is no backend or database yet; the architecture is designed so a real backend (Supabase / Firebase / PostgreSQL) can be swapped in behind the existing service layer without rewriting the UI.

> **Current status note** — everything in this application is a local demo. Data written through admin actions is persisted to the current browser's `localStorage` only and is **not** shared with other visitors. This is stated honestly in the UI throughout the product.

---

## Table of Contents

- [What this product is](#what-this-product-is)
- [Who it serves](#who-it-serves)
- [What problem it solves](#what-problem-it-solves)
- [Core features & modules](#core-features--modules)
- [User journey](#user-journey)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Data model & configuration](#data-model--configuration)
- [Admin dashboard](#admin-dashboard)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Production & deployment](#production--deployment)
- [Environment & configuration](#environment--configuration)
- [Troubleshooting](#troubleshooting)
- [Limitations & roadmap](#limitations--roadmap)

---

## What this product is

UAE Deals is a **classifieds / buy-sell advertising network built around WhatsApp communities**. Instead of operating a traditional marketplace where users post listings directly to a public feed, UAE Deals organizes buyers and sellers into **category communities per emirate** and lets sellers **advertise into those communities at low cost** under admin review.

Its core value proposition:

- **Emirate-first organization** — the seven emirates (Abu Dhabi, Dubai, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain) are first-class entities, each with its own communities and categories.
- **Low-cost advertising** — every general advertising package is under **USD 10**. There are also separate, clearly-priced Real Estate packages.
- **Admin-moderated** — ads, community requests, payments and business entries all pass through admin review before anything is published. Nothing is auto-approved.
- **Direct communication** — interested buyers contact sellers directly through WhatsApp. The platform provides the audience and the community; buyers and sellers make their own deal decisions.

## Who it serves

- **Buyers** — find the right community for what they need, in the emirate they live in.
- **Sellers** — publish low-cost ads to relevant communities with admin review.
- **Businesses & professionals** — access focused premium communities, product advertising and a dedicated real-estate vertical.
- **The UAE Deals admin** — manages communities, categories, packages, ad submissions, payments, requests and content from a protected dashboard that is not indexed or linked from the public site.

## What problem it solves

Traditional UAE classifieds and marketplaces are noisy, impersonal and often expensive to advertise on. UAE Deals solves this by:

- Replacing generic public listings with **organised, moderated WhatsApp communities** per category and emirate.
- Offering **affordable, transparent advertising** (no package over $10 for product ads) so individuals, home businesses and small sellers can afford reach.
- Keeping **trust, privacy and safety** central: no public display of phone numbers, clear community rules, manual ad review and safety guidance.
- Giving every ad a **manual verification path** so spam and misleading content are filtered before publication.

## Core features & modules

### Public site

- **Home page** — hero, search, emirate explorer, marketplace value, "what can you find", featured communities, how-it-works, FAQ and final CTA.
- **Explore UAE by Emirate** (`/emirates`, `/emirates/:emirate`, `/emirates/:emirate/category/:categorySlug`) — per-emirate pages listing that emirate's categories and community groups.
- **Categories** (`/categories`, `/categories/:slug`) — 13 buy & sell categories (Real Estate, Cars & Vehicles, Mobiles, Electronics, Furniture, Services, Fashion, Home & Living, Beauty, Sports, Baby & Kids, Free & Deals, Other).
- **Groups / Communities** (`/groups`) — the community directory with free, premium, business and real-estate community types; each group card renders a "link coming soon" state until the admin supplies a real WhatsApp URL.
- **Advertising** (`/advertising`, `/product-advertise`) — the seller journey: choose product vs real-estate, pick a package, pay, then submit the ad.
- **Pricing** (`/pricing`) — simple package comparison.
- **Checkout** (`/checkout?package=...&vertical=...`) — package purchase with manual payment verification (Bank Transfer, SadaPay, Crypto).
- **Submit an Ad** (`/submit-ad`) — multi-step ad builder (package & seller type → advertisement → photos → target audience → preview & submit).
- **My Packages & Orders** (`/my-packages`) — the buyer's purchase history, payment status, active package and downloadable receipt.
- **Membership** (`/membership`), **How It Works** (`/how-it-works`), **FAQ** (`/faq`), **About** (`/about`), **Contact** (`/contact`), **Help & Support** (`/help`), **Request a Community** (`/request-community`).
- **Real Estate vertical** (`/real-estate`, `/real-estate/groups`, `/real-estate/advertise`) — a dedicated property network with its own seller types (owner, agent, agency, developer, investor), listing types and 6 property packages.
- **Legal pages** — Terms of Use, Privacy Policy, Refund Policy, Disclaimer and Community Guidelines (`/terms`, `/privacy`, `/refund-policy`, `/disclaimer`, `/community-guidelines`).
- **404** — a styled not-found page.

### Advertising & packages

- **6 general packages** (all under USD 10): Single Post ($2.99), Community Pair ($3.99), Value Bundle ($4.99), Pro ($6.99), Spotlight ($8.99), Premium Reach ($9.99). Each defines the number of ad posts, community limit, validity window, featured placement and review priority.
- **6 Real Estate packages** (separate pricing): Property Starter ($4.99) through Property Max ($49.99).
- **Seller types** (Individual, Home Business, Brand & Manufacturer, Retailer & Reseller, Wholesaler & Distributor) are classification/profile fields — never a separate fee. The package you buy controls the promotion.
- **Recurring business promotion** — optional weekly plans (Starter / Growth / Business) for repeated visibility.

### Payments

- Manual verification workflow. Payment methods: **Bank Transfer**, **SadaPay**, **Crypto**.
- The buyer uploads payment proof images (JPEG/PNG/WebP), the admin verifies manually from the dashboard, and only **Approved** purchases become usable packages.
- Until the admin configures real payment details, checkout shows a clear "awaiting configuration" state — it never shows fake bank/crypto details.

## User journey

1. **Discover** — a visitor browses emirates, categories and communities to find where their audience is.
2. **Choose a package** — a seller selects product or real-estate advertising and picks a low-cost package on the Advertising or Pricing page.
3. **Checkout & pay** — the seller completes checkout (choose method → upload proof → enter details) and gets a reference ID (`UD-XXXXXX`) with a "pending verification" status.
4. **The admin verifies** the payment proof from the admin dashboard. Once approved, the package becomes the seller's **active package** (visible under *My Packages*).
5. **Submit the ad** — the seller builds the ad in the multi-step submit flow; the system auto-suggests relevant communities based on the category/title/description and the package's community limit.
6. **Admin review** — the ad submission goes into the review queue. Approved ads are published in the relevant communities; there is no "auto-publish".
7. **Buyers connect** — approved ads live in the communities and interested buyers contact the seller directly on WhatsApp.

## Technology stack

| Layer | Technology |
|-------|------------|
| UI framework | React 18 (`react`, `react-dom`) |
| Build tool | Vite 5 (`vite`, `@vitejs/plugin-react`) |
| Routing | React Router 6 (`react-router-dom`) |
| Styling | Tailwind CSS 3.4 (with `autoprefixer` + `postcss`) |
| Animation | Framer Motion (`framer-motion`) |
| Icons | `lucide-react` |
| Language | JavaScript (JSX, ESM) |

## Architecture

UAE Deals is a **static React SPA with a config + services data architecture**. There is no backend, database or external API in the current implementation.

```
Static config (src/config)
        │  read-only defaults
        ▼
   data.js (read layer)  ── merges config + localStorage overrides ──►  Components / Pages
        │
        ▼
   store.js (localStorage-backed state)  ── admin writes via update()
        │
        ▼
   services.js (service abstraction layer)
```

- **`src/config/*`** — single source of truth for content (emirates, categories, groups, packages, payments, real estate, policies, site copy, etc.).
- **`src/lib/store.js`** — a lightweight `localStorage`-backed store using React's `useSyncExternalStore`. This is the **no-database phase** data layer. State is persisted to the current browser only.
- **`src/lib/data.js`** — the read layer. It merges static config with admin overrides from the store. Components **never** read `localStorage` directly; they always go through `data.js`, so a future backend can be swapped in behind the same functions.
- **`src/lib/services.js`** — a service abstraction layer (`StorageService`, `GroupDataService`, `SubmissionService`, `PaymentService`, `RequestsService`, `SupportService`, `AnalyticsService`, `WhatsAppService`, `EmailService`, `AuthService`, `DestinationService`, `EmiratesService`). Each documents the shape a real backend implementation must match.
- **`src/lib/template.js`** — a category-aware ad template engine that builds WhatsApp-friendly ad text from submitted form data.

## Project structure

```
UAE Deals/
├── index.html                 # SPA entry + SEO meta / OpenGraph / JSON-LD
├── vite.config.js             # Vite config (React plugin, es2019 build target)
├── tailwind.config.js         # Theme tokens (brand colors, gradients, shadows)
├── postcss.config.js
├── package.json
├── public/
│   ├── favicon.svg
│   ├── robots.txt             # disallows /admin/
│   ├── vercel.json            # SPA rewrite → /index.html
│   ├── _redirects             # Netlify-style SPA redirect
│   ├── emirates-images/       # local emirate photography
│   └── videos/
├── design-system/             # generated design-system master/spec docs
└── src/
    ├── main.jsx               # React root (providers + router)
    ├── App.jsx                # route definitions (public + admin)
    ├── index.css              # Tailwind + global component utility classes
    ├── components/            # shared public components (Hero, Header, Footer, etc.)
    │   └── ui/                # primitives (Button, Field, Toast, PackageCard, ...)
    ├── layouts/
    │   ├── PublicLayout.jsx   # public shell + emirate mega menu
    │   └── AdminLayout.jsx    # protected admin shell with sidebar
    ├── pages/                 # public pages (one file per route)
    │   ├── admin/             # 15 admin modules
    │   ├── policies/          # legal page components
    │   └── realestate/        # real-estate vertical pages
    ├── config/                # static content/data (single source of truth)
    └── lib/                   # store, data, services, seo, template, utils
```

## Data model & configuration

All product content lives in `src/config` and is admin-editable through the dashboard (overrides are merged by `data.js`):

- **`emirates.js`** — the 7 emirates with positioning, images, approximate populations (labelled approximate) and their category sets.
- **`categories.js`** — 13 buy & sell categories with icons, descriptions and subcategories.
- **`groups.js`** — the community directory. Communities are **built from emirate + category definitions** (nationwide anchors, per-emirate category groups, per-emirate business/property groups, and admin-defined premium communities). Trust rules: `whatsappUrl` empty → "link coming soon"; `memberCount` is only ever a verified number; `status` is only "active" when the admin has verified the group.
- **`packages.js`** — the 6 general packages + seller types + recurring business plans.
- **`realestate.js`** — the real-estate vertical (seller types, listing types, communities, packages).
- **`payments.js`** — payment method catalog + admin-configured credentials (financial credentials are never hardcoded).
- **`destinations.js`** — **private** admin delivery destinations (WhatsApp + email) never rendered on the public site.
- **`contact.js`**, **`site.js`**, **`promotion.js`**, **`offers.js`**, **`faqs.js`**, **`policies.js`**, **`stats.js`**, **`reviews.js`** — site-wide copy, promotion/offer banners, FAQ, legal content and (intentionally empty until verified) stats/reviews.

**Integrity rules enforced throughout the config:** member counts, community tiers, stats, reviews, offers and payouts are never fabricated. When a value is unverified it stays empty and the UI shows an honest empty/“coming soon” state instead.

## Admin dashboard

Routes are under `/admin` (protected; `robots.txt` disallows `/admin/` and pages set `noindex`). The admin shell is code-split with lazy loading.

**Access** is a development-only gate (set an access code on first login — stored only as a hash; a production implementation must use server-side auth).

| Module | Route | Purpose |
|--------|-------|---------|
| Overview | `/admin/dashboard` | Key stats, recent submissions, recent activity |
| Emirates | `/admin/emirates` | Network Builder — manage emirates, categories, order, visibility |
| Groups | `/admin/groups` | Add / edit / feature / hide WhatsApp communities |
| Requests | `/admin/requests` | Approve / reject community, business and employer requests |
| Companies | `/admin/companies` | Employer access records and status |
| Categories | `/admin/categories` | Manage buy & sell categories |
| Real Estate | `/admin/real-estate` | Manage the real-estate vertical (communities, packages) |
| Ad Packages | `/admin/packages` | Edit general + real-estate package pricing/features |
| Ad Submissions | `/admin/submissions` | Review, approve, reject or publish incoming ads |
| Payments | `/admin/payments` | Verify / reject purchases and payment proofs |
| Analytics | `/admin/analytics` | Click-level local analytics events |
| Destinations | `/admin/destinations` | Configure submission delivery destinations |
| Content | `/admin/content` | Manage site content |
| Safety & Rules | `/admin/safety` | Manage safety guidance & rules |
| Settings | `/admin/settings` | Access code, contact info, payments config |

## Getting started

**Prerequisites:** Node.js (14.18+ / 16+ recommended; the project uses Vite 5, which requires Node 18+ for best results) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev
```

Vite prints the local URL to the terminal. Open it in a browser to see the SPA.

## Available scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run smoke` | Render-test all public routes server-side and assert expected copy (esbuild + Node) |

The `smoke` script uses `scripts/smoke-test.jsx` to render the app for a list of routes with `renderToString` and fail if expected content is missing.

## Production & deployment

The output is a static SPA (`dist/`) that serves any route from `index.html`.

**Build**

```bash
npm run build
# output → dist/
```

**Deploy to Vercel**

- Set the framework preset to **Vite**, output directory `dist` (or `dist` as build output).
- `public/vercel.json` already rewrites all routes to `/index.html` for client-side routing.
- Push to a Vercel project, or run `vercel` / `vercel --prod` from the repo root.

**Deploy to Netlify**

- Build command: `npm run build`; publish directory: `dist`.
- `public/_redirects` already contains the SPA fallback `/*  /index.html  200`.

**Deploy anywhere static**

Upload the contents of `dist/` to any static host and configure a wildcard/SPA fallback to `index.html` (so client-side routes like `/real-estate`, `/submit-ad`, `/admin/...` work on refresh).

## Environment & configuration

There is **no `.env` / environment-variable configuration** in the current implementation. All configuration is **code- and admin-driven**:

- **Content & data** — edit `src/config/*`, or change it at runtime from the **Admin → Settings** and other admin modules (overrides persist to `localStorage` for the current browser).
- **Payment credentials** — configure from **Admin → Settings → Payments**. Never edit credentials directly in `src/config/payments.js`; that file intentionally starts with empty/"not configured" values.
- **Admin delivery destinations** — configure from **Admin → Destinations** (stored in browser state; the file `src/config/destinations.js` holds defaults that are private and never rendered publicly).

## Troubleshooting

| Issue | Likely cause / fix |
|-------|--------------------|
| Dev server won't start or fails on `npm run dev` | Missing `node_modules` → run `npm install`; confirm Node version is compatible with Vite 5 (Node 18+ recommended). |
| Pages 404 / blank on refresh in production | SPA routing. Your host must rewrite all routes to `index.html`. Vercel already includes `vercel.json`; Netlify includes `_redirects`. |
| Admin shows "not signed in" | You must set an access code when first opening `/admin` (min 8 chars), then sign in with it. It is a local demo gate, not a real auth system. |
| Communities show "link coming soon" | The admin has not yet supplied a `whatsappUrl` for that community — this is intentional. Set it from **Admin → Groups**. |
| Data disappears when switching browsers/devices | All data (including admin overrides) is stored in that browser's `localStorage` only. There is no shared backend yet. |
| Checkout shows "payment instructions being finalized" | The admin has not configured real payment details in **Admin → Settings → Payments** yet. This is the intended safe default. |
| Build warning about a chunk > 500 kB | Expected for a single-bundle SPA; the admin routes are already lazy-loaded. Not an error. |

## Limitations & roadmap

The project is intentionally honest about the current, pre-backend scope:

- **Frontend-only, no database/backend.** All persistence is per-browser `localStorage`; it is not shared between users.
- **Admin access is a development gate** (`src/lib/services.js` — `AuthService`), not production authentication.
- **Analytics are local click events only** (`AnalyticsService`), not a production analytics provider.
- **Payments and ads are manually verified** by the admin; there is no automated payment gateway integration.
- **Community links, member counts and business entries require admin verification** before being shown — the platform never fabricates them.

The service layer (`src/lib/services.js`) and read layer (`src/lib/data.js`) are explicitly designed so a real backend (Supabase / Firebase / PostgreSQL) can be added later **behind the same interfaces** without rewriting the UI — let a future backend implementation replace `store.js`/`services.js` rather than the components.
