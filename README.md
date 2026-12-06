# Wyze Security System Bundle Builder

A responsive React.js bundle configurator built with plain JavaScript, functional components, and standard CSS. Shoppers can configure cameras (with per-color variant quantities), choose a monitoring plan, add sensors and accessories, review live totals and savings, and persist their configuration locally.

## Prerequisites

- Node.js 18+ (tested on Node `v24.18.0`)
- npm 9+ (tested on npm `11.16.0`)

## Getting Started (Clean Clone)

```bash
git clone https://github.com/Micheal950/task.git
cd task
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173/`).

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Project Structure

- `index.html` — Application HTML shell and `Inter` font import
- `src/main.jsx` — React root entry point
- `src/App.jsx` — Configurator state, accordion step coordination, `localStorage` persistence, and modal triggers
- `src/data/bundleData.json` — Data-driven JSON catalog (`steps`, `cameras`, `plans`, `sensors`, `accessories`, `initialPlanId`, `shippingRegularPrice`)
- `src/data/products.js` — Exports structured catalog slices from `bundleData.json`
- `src/components/AccordionStep.jsx` — Collapsible 4-step accordion container showing `STEP X OF 4`, distinct `N selected` count on the open step, and chevrons
- `src/components/ProductCard.jsx` — Product card with discount badge, color variant chips, per-variant quantity stepper, pricing, and `Learn More` modal trigger
- `src/components/PlanSection.jsx` — Monitoring plan selection grid (`Cam Unlimited`, `Cam Plus`, `Basic (No Plan)`)
- `src/components/SecuritySummary.jsx` — Live `Your security system` review panel with per-variant line items, synced `- / +` steppers, shipping row, satisfaction guarantee seal, dynamic totals/savings, `Checkout`, and `Save my system for later`
- `src/components/ProductIllustration.jsx` — Inline SVG product illustrations supporting dynamic color finishes (`White`, `Gray`, `Black`)
- `src/components/Icons.jsx` — Step icons, shipping badge, plan badge, swatch icons, and `100%` satisfaction guarantee seal
- `src/components/Modals.jsx` — `LearnMoreModal` and prototype `CheckoutModal`
- `src/styles/global.css` & `src/styles/configurator.css` — Standard CSS variables and responsive layouts for mobile (`< 768px`), tablet (`768px–1099px`), and desktop (`>= 1100px`)

## Key Decisions & Tradeoffs

- **Local JSON data source (`src/data/bundleData.json`)**: Used a local JSON file rather than a separate backend API so the project runs completely standalone from a clean clone.
- **Per-variant quantity state**: Quantities are keyed per `(productId, variant)` rather than per product alone, so switching color chips updates the card stepper to that variant's count while keeping other variants' counts and summary rows intact.
- **Immediate `localStorage` persistence**: Clicking **Save my system for later** writes `variantQuantities`, `colors`, and `selectedPlanId` directly to `localStorage` (`wyze_security_system_v2`) and restores them on page reload without requiring a form submission.
- **Inline SVG hardware illustrations**: Built product visuals as inline SVGs instead of relying on external image URLs so all color variants render reliably offline and in static deployments.
- **Prototype checkout flow**: Clicking **Checkout** opens a confirmation modal form rather than integrating a payment provider.
- **Standard CSS without UI frameworks**: Implemented all styling and responsive breakpoints with standard CSS to avoid unnecessary dependencies.
