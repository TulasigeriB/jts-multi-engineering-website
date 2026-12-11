# JTS Multi Engineering Solutions website

React + TypeScript + Vite + Tailwind CSS v4, with GSAP (ScrollTrigger, SplitText, DrawSVG) and Lenis smooth scrolling.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, then build into dist/
npm run preview  # serve the built site
```

Upload the contents of `dist/` to any static host.

## Where things live
- `src/data/` — all company text, machines and products. Edit content here, not in components.
- `src/assets/images.ts` — every image, its size, alt text, and whether it is a JTS photo or a manufacturer image.
- `src/components/sections/` — one file per page section.
- `src/components/ui/` — shared pieces (reveal text and images, counters, modal, machine card, cursor).
- `src/lib/animations.ts` — GSAP setup and the shared media queries.
- `CONTENT_MAP.md` — every claim on the site traced to a page of the company profile, plus open questions.

## Enquiry form
There is no backend. The form validates, then opens a pre-filled email to JTS; visitors attach drawings themselves.
The page states this, and offers a "Copy enquiry text" fallback.

## Motion
With "reduce motion" turned on in the visitor's system settings, smooth scrolling, pinning, parallax and reveals are all switched off
and every element is shown in place.
