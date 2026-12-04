# Content & Assets Pending from Tanya Agarwal (The Iconic Bags)

Track every client input still needed and where it plugs in.

| Needed from Tanya / Client | Status | Where it goes |
|---|---|---|
| Signed Quotation (`Iconic-Bags-Quotation.pdf` / `.html`) | Pending on disk | `docs/quotation/` (scope verification before Stage B backend) |
| Official Logo | Done — supplied & applied (`public/images/logo-dark.png`, `logo-light.png`) | `src/components/Logo.tsx`, `src/app/icon.svg` |
| Color Theme / Palette | **Confirmed: Sage & Cream** (`#FAF8F1` / `#EEF1E6` / `#3F5F47` / `#CFDDCB` / `#1F2D24`) | `src/app/globals.css`, `src/lib/palettes.ts`, `src/app/layout.tsx` |
| Homepage banner photos and headlines (2 to 3) | Placeholder studio photos (`public/images/sample/`) | Manage via `/admin/banners` in Stage B |
| Categories (names and 1 photo each) | Placeholder 5 bag styles | Manage via `/admin/categories` in Stage B |
| Initial products: name, category, 3 to 5 photos, colour variants + per-colour stock, MRP, selling price, description, material, dimensions, care, New/Bestseller flags | Placeholder 12 sample products | Enter via `/admin/products` in Stage B |
| Brand story / about text & tagline | Neutral craft placeholder | Homepage story block, `/about`, SEO description |
| Business legal/display name & address (with state), phone, contact email, WhatsApp number(s), owner alert email | Sample placeholders | `/admin/settings`, `.env` (`OWNER_EMAIL`), Plain Invoice, `/contact`, `/terms` |
| Delivery timelines & courier partner copy | Neutral placeholder | `/shipping` page |
| Returns / Exchange & Cancellation policy wording | Neutral placeholder (aligned with prepaid + unshipped-cancellation scope) | `/returns` and `/terms` pages |
| Domain name options | Pending | Vercel & `NEXT_PUBLIC_APP_URL` |
| Client-owned accounts & keys (Stage B backend only): Neon/Postgres DB, Razorpay (KYC done, test keys first), Cloudinary, SMTP email, Vercel | Pending (Stage B after UI approval) | Local `.env` & host env vars (never committed or shared in chat) |
| Stage A Admin Panel UI (`/admin/*`) | Done (Interactive mock preview) | `/admin/login`, `/admin`, `/admin/orders`, `/admin/orders/bills`, `/admin/products`, `/admin/categories`, `/admin/customers`, `/admin/messages`, `/admin/newsletter`, `/admin/banners`, `/admin/settings` |
