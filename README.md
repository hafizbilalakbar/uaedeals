# UAE Deals

**UAE Community & Opportunity Network** — a WhatsApp-based Buy & Sell advertising and community network that connects UAE buyers and sellers through category-based, emirate-organized WhatsApp communities.

UAE Deals is a single-page application (SPA) built with **React 18 + Vite**. It is a **static, frontend-only product** with a `localStorage`-backed data layer and a full admin dashboard. There is no backend, database, or external API in the current implementation.

> **Current status:** everything in this application is a local demo. Data written through admin actions is persisted to the current browser's `localStorage` only and is not shared with other visitors. The UI states this throughout the product.

---

## Table of Contents

- [Overview](#overview)
- [Business concept](#business-concept)
- [Target users](#target-users)
- [Core features](#core-features)
- [User flow](#user-flow)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Configuration](#configuration)
- [Admin dashboard](#admin-dashboard)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Production & deployment](#production--deployment)
- [Troubleshooting](#troubleshooting)

---

## Overview

UAE Deals is a **classifieds / buy-sell advertising network built around WhatsApp communities**. Instead of a traditional marketplace where users post listings to a public feed, UAE Deals organizes buyers and sellers into **category communities per emirate** and lets sellers **advertise into those communities at low cost** under admin review.

## Business concept

The platform's value proposition is:

- **Emirate-first organization** — the seven emirates (Abu Dhabi, Dubai, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain) are first-class entities, each with its own communities and categories.
- **Low-cost advertising** — every general advertising package is under **USD 10**, plus a separately-priced Real Estate package line.
- **Admin-moderated** — ads, community requests, payments and business entries pass through admin review before they are published. Nothing is auto-approved.
- **Direct communication** — interested buyers contact sellers directly through WhatsApp. UAE Deals provides the audience and the community; buyers and sellers make their own deal decisions.

## Target users

- **Buyers** — find the right community for what they need, in the emirate they live in.
- **Sellers** — publish low-cost ads to relevant communities with admin review.
- **Businesses & professionals** — access premium communities, product advertising and the dedicated Real Estate vertical.
- **The UAE Deals admin** — manages communities, categories, packages, ad submissions, payments, requests and content from a protected dashboard.

## Core features

### Public site

- **Home page** — hero, search, emirate explorer, marketplace value, "what can you find", featured communities, how-it-works, FAQ and final CTA.
- **Explore UAE by Emirate** (`/emirates`, `/emirates/:emirate`, `/emirates/:emirate/category/:categorySlug`) — per-emirate pages listing that emirate's categories and communities.
- **Categories** (`/categories`, `/categories/:slug`) — 13 buy & sell categories (Real Estate, Cars & Vehicles, Mobiles, Electronics, Furniture, Services, Fashion, Home & Living, Beauty, Sports, Baby & Kids, Free & Deals, Other).
- **Communities** (`/groups`) — the community directory with free, premium, business and Real Estate community types. Each group card renders a "link coming soon" state until the admin supplies a real WhatsApp URL.
- **Advertising** (`/advertising`, `/product-advertise`) — the seller journey: choose product vs Real Estate, pick a package, pay, then submit the ad.
- **Pricing** (`/pricing`) — package comparison.
- **Checkout** (`/checkout?package=...&vertical=...`) — package purchase with manual payment verification.
- **Submit an Ad** (`/submit-ad`) — multi-step ad builder (package & seller type → advertisement → photos → target audience → preview & submit).
- **My Packages & Orders** (`/my-packages`) — purchase history, payment status, active package and downloadable receipt.
- **Membership** (`/membership`), **How It Works** (`/how-it-works`), **FAQ** (`/faq`), **About** (`/about`), **Contact** (`/contact`), **Help & Support** (`/help`), **Request a Community** (`/request-community`).
- **Real Estate vertical** (`/real-estate`, `/real-estate/groups`, `/real-estate/advertise`) — a dedicated property network with property seller types, listing types and packages.
- **Legal pages** — Terms of Use, Privacy Policy, Refund Policy, Disclaimer and Community Guidelines.
- **404** — a styled not-found page.

### Advertising & packages

- **6 general packages** (all under USD 10): Single Post ($2.99), Community Pair ($3.99), Value Bundle ($4.99), Pro ($6.99), Spotlight ($8.99), Premium Reach ($9.99). Each defines the number of ad posts, community limit, validity window, featured placement and review priority.
- **6 Real Estate packages** (separate pricing): Property Starter ($4.99) through Property Max ($49.99).
- **Seller types** (Individual, Home Business, Brand & Manufacturer, Retailer & Reseller, Wholesaler & Distributor) are classification/profile fields — never a fee. The package you buy controls the promotion.
- **Recurring business promotion** — optional weekly plans (Starter / Growth / Business) for repeated visibility.

### Payments

- Manual verification workflow with three methods: **Bank Transfer**, **SadaPay**, **Crypto**.
- The buyer uploads payment proof images (JPEG/PNG/WebP); the admin verifies from the dashboard; only **Approved** purchases become usable packages.
- Until the admin configures real payment details, checkout shows an "awaiting configuration" state — it never shows fake bank/crypto details.

## User flow

1. **Discover** — a visitor browses emirates, categories and communities to find their audience.
2. **Choose a package** — a seller selects product or Real Estate advertising and picks a package on the Advertising or Pricing page.
3. **Checkout & pay** — the seller completes checkout (choose method → upload proof → enter details) and gets a reference ID (`UD-XXXXXX`) with a "pending verification" status.
4. **Admin verifies** the payment proof. Once approved, the package becomes the seller's **active package** (visible under *My Packages*).
5. **Submit the ad** — the seller builds the ad in the multi-step flow; the system auto-suggests relevant communities based on category/title/description and the package's community limit.
6. **Admin review** — the ad submission enters the review queue; approved ads are published in the relevant communities.
7. **Buyers connect** — approved ads live in the communities and interested buyers contact the seller directly on WhatsApp.

## Technology stack

| Layer | Technology |
|-------|------------|
| UI framework | React 18 (`react`, `react-dom`) |
| Build tool | Vite 5 (`vite`, `@vitejs/plugin-react`) |
| Routing | React Router 6 (`react-router-dom`) |
| Styling | Tailwind CSS 3.4 (`autoprefixer` + `postcss`) |
| Animation | Framer Motion (`framer-motion`) |
| Icons | `lucide-react` |
| Language | JavaScript (JSX, ESM) |

## Architecture

UAE Deals is a **static React SPA with a config + services data architecture**.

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

- **`src/config/*`** — the single source of truth for content (emirates, categories, groups, packages, payments, real estate, policies, site copy, etc.).
- **`src/lib/store.js`** — a lightweight `localStorage`-backed store using React's `useSyncExternalStore`. State is persisted to the current browser only.
- **`src/lib/data.js`** — the read layer that merges static config with admin overrides from the store. Components never read `localStorage` directly; they always go through `data.js`.
- **`src/lib/services.js`** — the service abstraction layer (`StorageService`, `GroupDataService`, `SubmissionService`, `PaymentService`, `RequestsService`, `SupportService`, `AnalyticsService`, `WhatsAppService`, `EmailService`, `AuthService`, `DestinationService`, `EmiratesService`).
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
│   ├── brand/
│   │   ├── favicon/            # favicon.ico, favicon.svg, PNG sizes, site.webmanifest
│   │   └── logo/               # uae-deals-header-logo.svg, uae-deals-footer-logo.svg
│   ├── robots.txt             # disallows /admin/
│   ├── vercel.json            # SPA rewrite → /index.html
│   ├── _redirects             # Netlify-style SPA redirect
│   ├── emirates-images/       # local emirate photography
│   └── videos/
├── design-system/             # design-system master/spec documentation
└── src/
    ├── main.jsx               # React root (providers + router)
    ├── App.jsx                # route definitions (public + admin)
    ├── index.css              # Tailwind + global component utility classes
    ├── components/            # shared public components (Hero, Header, Footer, ...)
    │   └── ui/                # primitives (Button, Field, Toast, PackageCard, ...)
    ├── layouts/
    │   ├── PublicLayout.jsx   # public shell + emirate mega menu
    │   └── AdminLayout.jsx    # protected admin shell with sidebar
    ├── pages/                 # public pages (one file per route)
    │   ├── admin/             # admin modules
    │   ├── policies/          # legal page components
    │   └── realestate/        # Real Estate vertical pages
    ├── config/                # static content/data (single source of truth)
    └── lib/                   # store, data, services, seo, template, utils
```

## Configuration

There is **no `.env` / environment-variable configuration**. All configuration is code- and admin-driven:

- **Content & data** — edit `src/config/*`, or change it at runtime from the admin modules (overrides persist to `localStorage` for the current browser).
- **Payment credentials** — configure from **Admin → Settings → Payments**. Credentials are never hardcoded; `src/config/payments.js` starts with empty/"not configured" values.
- **Admin delivery destinations** — configure from **Admin → Destinations**. `src/config/destinations.js` holds private defaults that are never rendered on the public site.

Content integrity is enforced across the config: member counts, community tiers, stats, reviews and offers are never fabricated. When a value is unverified it stays empty and the UI shows an honest empty/"coming soon" state.

## Admin dashboard

Routes live under `/admin` (protected; `robots.txt` disallows `/admin/` and pages set `noindex`). The admin shell is code-split with lazy loading.

**Access** is a development-only gate: set an access code on first login (stored only as a hash), then sign in with it.

| Module | Route | Purpose |
|--------|-------|---------|
| Overview | `/admin/dashboard` | Key stats and recent submissions |
| Emirates | `/admin/emirates` | Network Builder — manage emirates, categories, order, visibility |
| Groups | `/admin/groups` | Add / edit / feature / hide WhatsApp communities |
| Requests | `/admin/requests` | Approve / reject community, business and employer requests |
| Companies | `/admin/companies` | Employer access records and status |
| Categories | `/admin/categories` | Manage buy & sell categories |
| Real Estate | `/admin/real-estate` | Manage the Real Estate vertical (communities, packages) |
| Ad Packages | `/admin/packages` | Edit general + Real Estate package pricing/features |
| Ad Submissions | `/admin/submissions` | Review, approve, reject or publish incoming ads |
| Payments | `/admin/payments` | Verify / reject purchases and payment proofs |
| Destinations | `/admin/destinations` | Configure submission delivery destinations |
| Content | `/admin/content` | Manage site content |
| Safety & Rules | `/admin/safety` | Manage safety guidance & rules |
| Settings | `/admin/settings` | Access code, contact info, payments config |

## Getting started

**Prerequisites:** Node.js 18+ and npm (Vite 5 requires Node 18+).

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

The `smoke` script uses `scripts/smoke-test.jsx` to render the app for a list of routes with `renderToString` and fails if expected content is missing.

## Production & deployment

The build output is a static SPA (`dist/`) that serves any route from `index.html`.

**Build**

```bash
npm run build
# output → dist/
```

**Deploy to Vercel**

- Framework preset: **Vite**; output directory: `dist`.
- `public/vercel.json` already rewrites all routes to `/index.html` for client-side routing.
- Push to a Vercel project, or run `vercel` / `vercel --prod` from the repo root.

**Deploy to Netlify**

- Build command: `npm run build`; publish directory: `dist`.
- `public/_redirects` already contains the SPA fallback `/*  /index.html  200`.

**Deploy anywhere static**

Upload the contents of `dist/` to any static host and configure a wildcard/SPA fallback to `index.html` so client-side routes work on refresh.

## Troubleshooting

| Issue | Likely cause / fix |
|-------|--------------------|
| Dev server won't start or fails on `npm run dev` | Missing `node_modules` → run `npm install`; confirm Node 18+. |
| Pages 404 / blank on refresh in production | SPA routing: the host must rewrite all routes to `index.html`. Vercel already includes `vercel.json`; Netlify includes `_redirects`. |
| Admin shows "not signed in" | Set an access code (min 8 chars) when first opening `/admin`, then sign in. It is a local demo gate, not a full auth system. |
| Communities show "link coming soon" | The admin has not supplied a `whatsappUrl` for that community. Set it from **Admin → Groups**. |
| Data disappears when switching browsers/devices | All data (including admin overrides) is stored in that browser's `localStorage` only. |
| Checkout shows "payment instructions being finalized" | The admin has not configured real payment details in **Admin → Settings → Payments** yet. This is the intended safe default. |
| Build warning about a chunk > 500 kB | Expected for a single-bundle SPA; admin routes are already lazy-loaded. Not an error. |
