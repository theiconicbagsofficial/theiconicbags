# UI Design Notes — The Iconic Bags (Stage A Storefront)

## 1. Reference Template Audit (`C:\Users\hp\Downloads\chique_bags`)
Observed from `store.html` and `index.html` (read-only):
- **Typography & Mood:** Uses `Playfair Display` + `Plus Jakarta Sans` (and `Bodoni Moda` + `DM Sans` on the coming-soon screen) on white/blush-pink gradients (`#fdf5f7`, `#d8899f`).
- **Navigation:** Left-aligned brand text/logo, centered uppercase nav links with underline hover, right action icons; announcement bar advertising a coupon code (`CHIQUE15`).
- **Hero & Category Rhythm:** 2-column pink gradient hero with a rounded card and floating price pill, followed by circular Instagram-story category avatars, a gray trust bar, single tabbed product grid, dark Under-₹999 promo banner with gifting link, and a 5-square lookbook above a dark charcoal footer.
- **Cards & Controls:** Rounded `16px–24px` corners, pill buttons (`border-radius: 30px`), static 310px image height with single photo zoom, wishlist circle button, and full-width pill `Add to Bag` button.

## 2. Design Direction Chosen for The Iconic Bags
To ensure **The Iconic Bags** feels like a distinct, editorial leather-goods & handbag house rather than a recolour of Chique:
- **Aesthetic:** *Quiet Editorial Atelier* — crisp architectural framing, sharp `2px` corners (`--radius-card: 2px`), 1px structural hairline dividers, generous negative space, and warm contrast driven by the active palette token set (default **Warm Beige** `#FAF6EE` / `#EFE4D2` / `#5C4028` / `#2B2118`, matched to the client's uploaded script logo).
- **Scope:** Stage A Storefront UI only (Admin panel intentionally excluded until storefront UI approval per developer instruction), running on port `3001` via typed mock data in `src/lib/mock/` behind `src/lib/services/`.
- **Removed per Quotation Scope:** No Gift Box options/fees/pages, no GST/HSN/Tax Invoice wording, no Return Request workflow/portal, no Coupon input boxes or coupon marketing, no Reels or Testimonials sections.

## 3. What Is Different from the Template (12 Deliberate Differences)

| Area | Chique Template | The Iconic Bags Storefront |
|---|---|---|
| **1. Typography** | Playfair Display + Plus Jakarta Sans (or Cormorant + Jost) | **Fraunces** (optical editorial serif) + **Manrope** (tabular-numeral clean UI sans) |
| **2. Shape Language** | 16px–24px rounded cards, pill buttons (`30px`), soft drop shadows | Architectural `2px` corners, 1px hairline borders, sharp rectangular CTAs, crisp flat elevation |
| **3. Palette System** | Fixed blush-pink & charcoal palette | Tokenized 6-palette system (`Warm Beige` default matched to client logo) with live preview switcher in `globals.css` |
| **4. Header Arrangement** | Left logo, centered nav links, right icons | **Split editorial bar**: Left links (`Shop` mega-menu, `New In`, `Bestsellers`, `About`), **Centered Script Crown-Bag Logo**, Right search/favourites/account/bag |
| **5. Announcement Bar** | Coupon code promo bar | Clean warm beige shipping/brand bar (`Free Shipping on Every Order Across India`) |
| **6. Hero Composition** | Static 2-column pink gradient card with floating price pill | **3-Slide Full-Width Editorial Carousel** with touch swipe, slide counter (`01/03`), hairline nav arrows, and `prefers-reduced-motion` control |
| **7. Shop by Style** | Horizontal row of circular story avatars | **Asymmetric 5-Tile Editorial Bento Grid** (1 feature vertical card + 4 structured cards with item counts) |
| **8. Homepage Rhythm** | Single tabbed grid + Under-₹999 dark promo box | Distinct curated sections: Banner Slider -> Bento Categories -> Bestsellers -> Brand Story Manifesto -> Numbered New Arrivals -> Newsletter -> Instagram Strip |
| **9. Product Cards** | Single photo scale on hover, top-left pill badge, pill CTA | **3:4 portrait aspect**, **second-photo crossfade on hover**, live variant colour switching on card, minimal corner tags, subtle quick-add bar |
| **10. Shop Filtering** | Centered tab pills / side column | **Sticky Top Filter Bar** (category, colour, price band, in-stock, sort) on desktop + **Slide-Up Bottom Sheet** on mobile + URL-synced params |
| **11. Product Detail Page** | Basic image + stack | **Vertical left thumbnail rail**, colour-reactive gallery, per-colour low-stock/sold-out logic, sticky buy box, **collapsible spec/care accordions**, delivered-order-gated reviews |
| **12. Footer & Mobile Bar** | Rounded 5-tile lookbook + charcoal footer + pill mobile bar | Warm sand-beige footer synced with active palette, integrated `@theiconicbags05` strip, 4-column index, and clean hairline mobile bottom tab bar (`44px+` touch targets) |
