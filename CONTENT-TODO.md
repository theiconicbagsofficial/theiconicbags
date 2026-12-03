# Content & Assets Pending from Tanya Agarwal (The Iconic Bags)

Track every client input still needed and where it plugs in.

| Needed from Tanya / Client | Status | Where it goes |
|---|---|---|
| Signed Quotation (`Iconic-Bags-Quotation.pdf` / `.html`) | Pending | `docs/quotation/` (scope verification before Admin UI & Stage B) |
| Official Logo (note: two draft PNGs exist in `Downloads`: `The Iconic Bags Luxury Logo.png` and `The Iconic Bags Boutique Logo.png` — confirm if one is final or send vector/PNG) | Pending confirmation | `src/components/Logo.tsx`, `src/app/icon.svg` / favicon, email header, Razorpay checkout |
| Palette choice from the 6 options (or derived from final logo) | Pending (Navy & Ivory active as default) | `src/app/globals.css` theme tokens |
| Homepage banner photos and headlines (2 to 3) | Placeholder studio photos (`public/images/sample/`) | Banner slider data (Admin > Settings > Banners in Stage B) |
| Categories (names and 1 photo each) | Placeholder 5 bag styles | Shop by Style & `/shop` filters (Admin > Categories in Stage B) |
| Initial products: name, category, 3 to 5 photos per product, colour variants + per-colour stock, MRP, selling price, description, material, dimensions, care, New/Bestseller flags | Placeholder 12 sample products | Catalogue & Product Detail pages (entered via Admin > Products in Stage B) |
| Brand story / about text & tagline | Neutral craft placeholder | Homepage story block, `/about`, SEO metadata |
| Business legal/display name & address (with state), phone, contact email, WhatsApp number(s), owner alert email | Sample/empty placeholders | Site Settings, `.env` (`OWNER_EMAIL`), Plain Invoice, `/contact`, `/terms` |
| Delivery timelines & courier partner copy | Neutral placeholder | `/shipping` page |
| Returns / Exchange & Cancellation policy wording | Neutral placeholder (must match prepaid + unshipped-cancellation scope) | `/returns` and `/terms` pages |
| Domain name options | Pending | Vercel & `NEXT_PUBLIC_APP_URL` |
| Client-owned accounts & keys (for Stage B only): Neon/Postgres DB, Razorpay (KYC done, test keys first), Cloudinary, SMTP email, Vercel | Pending (Stage B) | Local `.env` & host env vars (never committed or shared in chat) |
| Admin UI approval & seed credentials | Deferred (storefront UI built first per developer request) | Stage A Admin UI / Stage B `.env` |
