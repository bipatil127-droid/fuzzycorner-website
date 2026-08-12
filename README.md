# FuzzyCorner Website

A premium, mobile-first bouquet & gifting website for FuzzyCorner
(Bangalore, Karnataka), built with React + TypeScript + Vite + Tailwind CSS.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/     UI components (Navbar, Hero, ProductCard, modals, etc.)
  data/           Product/category data + shared TypeScript types
  config/         Central business configuration (business.ts)
  utils/          WhatsApp message builder, UPI links, order IDs, currency
  hooks/          Cart state (useCart.tsx)
  App.tsx         Wires all sections + modals together
  main.tsx        App entry point
public/
  images/         Placeholder bouquet illustrations (SVG) + favicon
```

## Things to update before launch

1. **UPI ID** — open `src/config/business.ts` and replace
   `upiId: "YOUR_UPI_ID_HERE"` with your real UPI ID (e.g.
   `fuzzycorner@okhdfcbank`). This automatically enables the QR code and
   "Pay in UPI App" button at checkout. Until then, checkout honestly
   shows "UPI payment isn't set up yet" instead of a broken flow.

2. **Instagram URL** — update `instagramUrl` in the same file with your
   real profile link.

3. **Real product photos** — swap the files in `public/images/` (e.g.
   `rose-bouquet.svg`) for real photos. Keep the same filenames, or update
   the `image` field for each product in `src/data/bouquets.ts`.

4. **New products / prices** — edit `src/data/bouquets.ts` for flower
   bouquets, or `src/data/comingSoon.ts` to prep Chocolate Bouquets, Gift
   Hampers, or Artificial Flower Bouquets (copy the `Product` shape used
   in `bouquets.ts`).

   > Note: `Categories.tsx` currently always renders "Coming Soon" cards
   > for these three categories. Once you add real products to
   > `comingSoon.ts`, a small follow-up change is needed to render an
   > actual catalogue for that category (the same pattern used for
   > flower bouquets in `ProductCatalogue.tsx`) — quick to do whenever
   > you're ready to launch one of them.

5. **Testimonials** — replace the placeholder cards in
   `src/components/Testimonials.tsx` with real customer reviews once you
   have them.

6. **About section copy** — `src/components/About.tsx` has two paragraphs
   marked `EDITABLE` — personalize them with your own story.

## Notes

- Ordering is WhatsApp-first: every order builds a formatted message and
  opens `wa.me` with it pre-filled. Nothing is stored on a server — there
  is no backend/database in this version.
- Only one product can be in the cart at a time, by design. Adding a
  second, different product prompts the customer to replace the current
  item.
- Reference photos (for customization or custom bouquet requests) are
  only held in the browser during that session — they are **not
  uploaded or stored anywhere**. The UI reminds customers to also attach
  the photo directly in the WhatsApp chat that opens.
- The price list image you provided prints the fourth flower as "Tulip
  boutique" (not "bouquet") — that's reproduced exactly as printed in
  `src/data/bouquets.ts`. If that was a typo on the original card, just
  update the `name` field there.
