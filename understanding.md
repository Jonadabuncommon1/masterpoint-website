# Masterpoint Resources Ltd — Platform Understanding & Developer Guide

## 1. Platform Overview

**Masterpoint Resources Limited** (`masterpoint-resources`) is a static-first, serverless corporate website, materials catalogue, project portfolio, and lead-generation platform built for a Nigerian building contractor and building materials supplier.

Instead of a traditional backend + database e-commerce architecture, the platform uses:
- **Content-as-Code** (`src/data/*.ts`) for all business, catalogue, portfolio, and FAQ data.
- **Client-side state (`localStorage`)** for the materials order list ("cart").
- **WhatsApp (`wa.me`)** as the primary conversion and order-confirmation channel.
- **Flutterwave Inline v3** for optional client-side deposit/invoice payments in NGN.

---

## 2. Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | **Next.js 16.3.5** (App Router) | `poweredByHeader: false` in `next.config.ts` |
| UI Library | **React 19.2.8** + **TypeScript 5** | Functional components, `use client` only where interactive |
| Styling | **Tailwind CSS v4** (`@tailwindcss/postcss`) | Brand palette & fonts defined in `src/app/globals.css` |
| Fonts | `Inter`, `Oswald`, `Rajdhani` (`next/font/google`) | Configured in `src/app/layout.tsx` |
| Payments | **Flutterwave Inline v3** | Loaded dynamically via `https://checkout.flutterwave.com/v3.js` |
| Asset Pipeline | **Sharp 0.35.4** + **Python** + **ffmpeg** | Build-time scripts in `scripts/` |
| Backend / DB | **None** | No `src/app/api/`, no ORM, no database |

---

## 3. How to Start & Run Locally

### Prerequisites
- **Node.js** (compatible with Next.js 16 / `@types/node` `^20`) and **npm**
- **Python** (only needed if running `npm run check-assets`)

### Local Development
1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variables (optional)**:
   Create a `.env.local` file in the project root (note: `.env.example` is not currently present in the repo):
   ```env
   NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-xxxxxxxxxxxxxxxxxxxx-X
   ```
   - If `NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY` is **not set**, the `/cart` checkout panel automatically falls back to a **WhatsApp bank-transfer arrangement** button, so the site remains fully functional.
3. **Start the dev server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

### Available NPM Scripts (`package.json`)
| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint (`eslint-config-next`) |
| `npm run check-assets` | Run `python scripts/check_assets.py` to flag oversized media in `public/` |

---

## 4. Directory Structure

```text
masterpoint-website/
├── public/                     # Static images & compressed videos
├── scripts/                    # Build-time Sharp image processors & asset checker
│   ├── check_assets.py
│   ├── process-images.js
│   ├── process-hero-banners.js
│   └── ...
├── src/
│   ├── app/                    # Next.js App Router pages & metadata routes
│   │   ├── about/page.tsx
│   │   ├── calculators/page.tsx
│   │   ├── cart/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── faq/page.tsx
│   │   ├── materials/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── services/page.tsx
│   │   ├── terms-conditions/page.tsx
│   │   ├── globals.css         # Tailwind v4 @theme tokens & custom animations
│   │   ├── layout.tsx          # Root layout: fonts, CartProvider, Header, Footer, WhatsAppButton
│   │   ├── not-found.tsx
│   │   ├── page.tsx            # Homepage (composed of 10 section components)
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── calculators/        # CostEstimator.tsx, QuantityCalculator.tsx
│   │   ├── contact/            # ContactForm.tsx (routes to WhatsApp)
│   │   ├── home/               # Hero, ServicesOverview, MaterialsPreview, FeaturedProjects, etc.
│   │   ├── layout/             # Header.tsx, Footer.tsx, ConditionalFooter.tsx, WhatsAppButton.tsx
│   │   ├── projects/           # ProjectCard.tsx, ProjectsGallery.tsx
│   │   ├── services/           # ProjectStarterGuide.tsx
│   │   ├── shared/             # Container, Accordion, Lightbox, ProtectedImage, StatCounter, etc.
│   │   └── shop/               # CartContext.tsx, MaterialsCatalogue.tsx, ConcreteToolsShop.tsx, FlutterwaveCheckout.tsx
│   ├── data/                   # Plain TypeScript data modules (content-as-code)
│   │   ├── company.ts          # Legal name, phones, WhatsApp number, address, stats, policies
│   │   ├── materials.ts        # Materials catalogue & categories
│   │   ├── services.ts         # Construction services & capabilities
│   │   ├── projects.ts         # Portfolio projects & media paths
│   │   ├── projectGuide.ts     # Project starter guide content
│   │   ├── hero.ts             # Hero slideshow banners & equipment showcase
│   │   ├── faq.ts              # Frequently asked questions
│   │   └── testimonials.ts     # Client quotes (currently placeholders per README.md)
│   └── lib/
│       ├── flutterwave.ts      # FlutterwaveConfig type, env key, generateTxRef()
│       ├── shuffle.ts          # reshuffle() Fisher-Yates without back-to-back repeats
│       └── whatsapp.ts         # whatsappLink() URL builder
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 5. How Key Flows & Logic Work

### A. Materials Order List ("Cart") — `src/components/shop/CartContext.tsx` & `src/app/cart/page.tsx`
- Stored in React Context (`CartProvider` in `layout.tsx`) and synced to `window.localStorage` under key `"masterpoint-cart"`.
- Uses a two-pass hydration guard (`hydrated` state in `useEffect`) so server-rendered HTML (empty cart) never mismatches initial client hydration.
- Cart items store `{ id, name, unit, qty }` — **no unit prices are stored in the cart** because bulk material prices fluctuate with market rates.
- On `/cart`, clicking **Send Order via WhatsApp** formats the item list into a pre-filled `https://wa.me/...` message for live quote & delivery confirmation.

### B. Concrete Tools & Finishing Materials — `src/components/shop/ConcreteToolsShop.tsx`
- Unlike `src/data/materials.ts`, this component defines its own hardcoded `SECTIONS` array containing fixed NGN prices (e.g., Colour Hardener, Antique Release Agent, Sealer Polish, edgers, groovers, trowels) and links to photos/videos in `public/images/tools/` and `public/videos/tools/`.

### C. Payments — `src/components/shop/FlutterwaveCheckout.tsx`
- Renders alongside the cart on `/cart` for paying a deposit or invoice in `NGN` (`card`, `banktransfer`, `ussd`).
- Generates a client-side reference `MPR-<timestamp>-<random>` via `generateTxRef()`.
- Opens Flutterwave's modal (`window.FlutterwaveCheckout`).

### D. Calculators — `src/components/calculators/`
- **Cost Estimator (`CostEstimator.tsx`)**:
  - Uses hardcoded `RATE_PER_SQM` (`Shell`: ₦150,000, `Standard`: ₦280,000, `Premium`: ₦420,000) × `area` (20–2,000 sqm), outputting a `±15%` indicative range (`0.85` to `1.15`).
  - Note: `projectType` is passed into the WhatsApp quote message, not used in the price formula.
- **Quantity Calculator (`QuantityCalculator.tsx`)**:
  - Calculates `area = length * height`, multiplies by `BLOCKS_PER_SQM` (`6" Block`: 13, `9" Block`: 10) and `WASTAGE_FACTOR` (`1.05`), and estimates cement bags at `45` blocks per 50kg bag.
  - Both calculators open WhatsApp with the calculated summary pre-filled.

### E. Contact Form — `src/components/contact/ContactForm.tsx`
- Does not submit to an email server or API. `handleSubmit` builds a structured text message and opens `https://wa.me/...` in a new tab.

### F. Media Protection — `src/components/shared/ProtectedImage.tsx`
- Wraps `next/image` with `pointer-events-none`, `draggable={false}`, `onContextMenu` prevention, and a transparent `z-10` overlay `<span>` to deter casual right-click "Save Image As" and drag-saving.

---

## 6. Critical Notes & Known Gaps

1. **No server-side payment verification**: `FlutterwaveCheckout.tsx` marks `status = "success"` directly inside the client-side `callback` without verifying the transaction with Flutterwave's backend API (`/v3/transactions/{id}/verify`). If automated order fulfillment is ever added, a Next.js API route + secret key verification will be required.
2. **Cart-to-Flutterwave amount is independent**: `FlutterwaveCheckout` on `/cart` defaults to `50000` NGN (`defaultAmount = 0` → `50000`) and is not wired to the items in `CartContext`.
3. **Duplicate WhatsApp helper**: `whatsappLink` in `src/lib/whatsapp.ts` and `buildWhatsAppLink` in `src/data/company.ts` implement the exact same `wa.me` URL formatting.
4. **Placeholder testimonials**: `src/data/testimonials.ts` contains placeholder quotes (as documented in `README.md`) that should be replaced with verified client reviews.
5. **Hardcoded calculator rates**: `RATE_PER_SQM` in `CostEstimator.tsx` must be updated manually as Nigerian construction material and labour prices change.
