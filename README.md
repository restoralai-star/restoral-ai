# RestoralAI — Next.js + Tailwind

A faithful rebuild of the RestoralAI landing page in **Next.js 14 (App Router)** + **TypeScript** + **Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx          # Root layout + fonts (Fraunces + Inter)
  page.tsx            # Home (all sections)
  globals.css         # Tailwind layers + design tokens
  checkout/           # Checkout / plan selection
  privacy-policy/     # Legal pages (placeholder copy)
  terms/
  refund-policy/
components/            # Navbar, Hero, Pricing, Testimonials, etc.
lib/data.ts           # All site content/copy in one place
tailwind.config.ts    # Color palette, fonts, shadows
```

## Customizing

- **Content & copy:** everything lives in `lib/data.ts` — edit it in one place.
- **Colors:** the warm cream + amber palette is in `tailwind.config.ts` under `colors`.
- **Fonts:** swap Fraunces/Inter in `app/layout.tsx`.
- **Brand name / contact:** the `BRAND` object in `lib/data.ts`.

## Notes

- Tool/audience icons use `lucide-react`. Swap to emoji if you prefer the original glyphs.
- The contact + checkout forms are front-end only — wire them to your backend / payment provider.
- Legal page text is placeholder; replace with your reviewed copy before launch.
