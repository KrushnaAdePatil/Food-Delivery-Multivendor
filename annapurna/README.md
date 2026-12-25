# Annapurna — Multivendor Food & Pantry Delivery

**Annapurna** is a modern, self-contained multivendor food & grocery delivery web application built from scratch with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

## Key Features
- **Discovery & Home (`/`)** — Location picker, cuisine category pills, featured kitchens, coupon copy strip, and bestselling dishes.
- **Kitchens & Search (`/restaurants`)** — Multi-filter catalog (cuisine, shop type, pure veg, free delivery, sort by rating/speed/fee).
- **Deals & Coupons (`/deals`)** — Active promo codes (`ANNAPURNA20`, `FEAST60`, `FIRSTBITE`) and discounted kitchens.
- **Restaurant Menu (`/restaurant/[slug]`)** — Category tabs, veg filter, dish customization modal (portion variants, add-ons, cooking notes), favorites.
- **Cart Drawer & Checkout (`/checkout`)** — Delivery vs. pickup, saved addresses, partner tip, coupon validation, and UPI/Card/Wallet/COD options.
- **Live Order Tracking (`/order/[id]`)** — Step-by-step interactive timeline, rider card, receipt, and status simulation.
- **Customer Profile (`/profile`)** — Order history with reorder, address CRUD, favorites, Annapurna Wallet top-up, and vouchers.
- **Admin Dashboard (`/admin`)** — Live KPIs, weekly revenue trend, order queue status management, partner kitchen toggles, and coupon creation.
- **Supporting Pages** — `/rider` (partner onboarding), `/about`, `/help` (FAQ + contact form), `/privacy`, `/terms`, and custom 404 page.

## Local Development
```bash
npm install
npm run dev
```

All state persists locally in your browser via `localStorage` (`annapurna_state_v1`) with zero external backend required.
