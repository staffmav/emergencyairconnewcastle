# TODO: Add the Open Graph share image

This site references `/og-default.png` in its social meta tags (Open Graph and
Twitter cards), but **the image itself is not included** — you need to supply it.

## What to provide

- **File name:** `og-default.png` (place it in this `/public` folder, then delete
  this `.TODO.md` file)
- **Dimensions:** 1200 × 630 px
- **Format:** PNG or JPG (keep it well under ~1 MB for fast sharing)

## Suggested content

- Brand: "Emergency Aircon Newcastle"
- Strap: "Emergency air conditioning repairs across Newcastle & the North East"
- Phone: 0191 743 9144
- Use the brand navy (#0B2545) with the teal (#2EC4B6) / red (#E63946) accents

Once added, the social preview will render automatically — the meta tags are
already wired up in `src/lib/metadata.ts`.
