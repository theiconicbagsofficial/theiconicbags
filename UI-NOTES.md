# UI Design Notes — The Iconic Bags (Complete Stage A UI)

## 1. Reference Template Audit (`C:\Users\hp\Downloads\chique_bags`)
Observed from `store.html` and `index.html` (read-only):
- **Typography & Mood:** Uses `Playfair Display` + `Plus Jakarta Sans` (and `Bodoni Moda` + `DM Sans` on the coming-soon screen) on white/blush-pink gradients (`#fdf5f7`, `#d8899f`).
- **Navigation:** Left-aligned brand text/logo, centered uppercase nav links with underline hover, right action icons; announcement bar advertising a coupon code (`CHIQUE15`).
- **Hero & Category Rhythm:** 2-column pink gradient hero with a rounded card and floating price pill, followed by circular Instagram-story category avatars, a gray trust bar, single tabbed product grid, dark Under-₹999 promo banner with gifting link, and a 5-square lookbook above a dark charcoal footer.
- **Cards & Controls:** Rounded `16px–24px` corners, pill buttons (`border-radius: 30px`), static 310px image height with single photo zoom, wishlist circle button, and full-width pill `Add to Bag` button.

## 2. Design Direction Chosen for The Iconic Bags
- **Aesthetic:** *Quiet Editorial Atelier* — crisp architectural framing, sharp `2px` corners, 1px structural hairline dividers, generous negative space, and the client's chosen **Sage & Cream** palette (`#FAF8F1` canvas, `#EEF1E6` surface, `#3F5F47` forest sage accent, `#CFDDCB` soft sage announcement strip, `#1F2D24` deep botanical charcoal text & footer).
- **Complete Stage A Scope:** Storefront UI + full interactive Admin Panel UI (`/admin/*`) backed by shared typed mock state (`StoreProvider` / `src/lib/mock/` behind `src/lib/services/`), configured for port `3001`.
- **Mobile Polish Applied (from client screenshot review):**
  - Replaced floating bottom-left preview overlay (which collided with mobile checkout form inputs) with a sleek, non-overlapping top utility preview strip in `SiteHeader` and `AdminShell`.
  - Fixed checkout 3-step stepper labels on narrow `375px` screens (`Contact` / `Address` / `Payment`) so step titles never truncate with ellipses.
- **Excluded per Quotation Scope:** No Gift Box options/fees/pages, no GST/HSN/Tax Invoice wording, no customer Return Request workflow/portal, no Coupon input boxes or coupon marketing, no Reels or Testimonials sections.

## 3. What Is Different from the Template (13 Deliberate Differences)

| Area | Chique Template | The Iconic Bags UI |
|---|---|---|
| **1. Typography** | Playfair Display + Plus Jakarta Sans (or Cormorant + Jost) | **Fraunces** (optical editorial serif) + **Manrope** (tabular-numeral clean UI sans) |
| **2. Shape Language** | 16px–24px rounded cards, pill buttons (`30px`), soft drop shadows | Architectural `2px` corners, 1px hairline borders, sharp rectangular CTAs, crisp flat elevation |
| **3. Palette System** | Fixed blush-pink & charcoal palette | Tokenized theme driven by client-chosen **Sage & Cream** (`#FAF8F1`, `#EEF1E6`, `#3F5F47`, `#CFDDCB`, `#1F2D24`) in `globals.css` |
| **4. Header Arrangement** | Left logo, centered nav links, right icons | **Split editorial bar**: Left links (`Shop` mega-menu, `New In`, `Bestsellers`, `About`), **Centered Crown-Bag Logo**, Right search/favourites/account/bag + slim non-overlapping Preview strip |
| **5. Announcement Bar** | Coupon code promo bar | Clean pastel sage (`#CFDDCB`) bar (`Free Shipping on Every Order Across India`) |
| **6. Hero Composition** | Static 2-column pink gradient card with floating price pill | **3-Slide Full-Width Editorial Carousel** with touch swipe, slide counter (`01/03`), hairline nav arrows, and `prefers-reduced-motion` control |
| **7. Shop by Style** | Horizontal row of circular story avatars | **Asymmetric 5-Tile Editorial Bento Grid** (1 feature vertical card + 4 structured cards with item counts) |
| **8. Homepage Rhythm** | Single tabbed grid + Under-₹999 dark promo box | Curated flow: Banner Slider -> Bento Categories -> Bestsellers -> Brand Story Manifesto -> Numbered New Arrivals -> Newsletter -> Instagram Strip |
| **9. Product Cards** | Single photo scale on hover, top-left pill badge, pill CTA | **3:4 portrait aspect**, **second-photo crossfade on hover**, live variant colour switching on card, minimal corner tags, crisp border CTA |
| **10. Shop Filtering** | Centered tab pills / side column | **Sticky Top Filter Bar** (category, colour, price band, in-stock, sort) on desktop + **Slide-Up Bottom Sheet** on mobile + URL-synced params |
| **11. Product Detail Page** | Basic image + stack | **Vertical left thumbnail rail**, colour-reactive gallery, per-colour low-stock/sold-out logic, sticky buy box, **collapsible spec/care accordions**, delivered-order-gated reviews |
| **12. Footer & Mobile Bar** | Rounded 5-tile lookbook + charcoal footer + pill mobile bar | Deep forest `#1F2D24` editorial footer with inverted logo, integrated `@theiconicbags05` strip, 4-column index, and clean hairline mobile bottom tab bar (`44px+` targets) |
| **13. Admin Panel UI** | Legacy Chique admin branding, gift & return modules | Re-skinned in **Sage & Cream** + `#1F2D24` sidebar with inverted logo, shared plain invoice/bills modules, zero gift/GST/return-request clutter, plus **Reset Sample Data** preview control |
