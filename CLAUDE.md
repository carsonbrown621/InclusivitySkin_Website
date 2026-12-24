# Inclusivity Skin website

Website for Inclusivity Skin Aesthetics, Kelsea Fretwell's skincare and laser clinic in Meridian, Idaho. Built by Carson Brown (GitHub: carsonbrown621) as a client project and portfolio piece.

## Stack and commands
- Astro static site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.
- Live: https://carsonbrown621.github.io/InclusivitySkin_Website/
- `npm run dev` (local preview at http://localhost:4321/InclusivitySkin_Website/), `npm run dev -- --host` (preview on a phone on the same Wi-Fi), `npm run build` (run before every push).
- Developed on Windows with Git Bash. The project folder is inside OneDrive.

## Paths and links
- `astro.config.mjs` sets `base: '/InclusivitySkin_Website'`. Never hard-code a leading `/` in links or image paths. Always use `url('path')` from `src/lib/url.js`.
- When Kelsea's custom domain is connected: set `site` to the domain, delete `base`, add `public/CNAME`.

## Where content lives (edit data, not markup)
- `src/data/site.js`: business info (address, phone, email, Instagram handle, Vagaro booking URL, Cherry URL) and the nav bar list.
- `src/data/services.json`: the full service menu with descriptions and prices, taken from her Vagaro page. The Services and Laser pages both read from it.
- `src/data/finder.js`: Skin Finder goals, recommendations and prices. Keep its prices in sync with services.json.
- `src/data/reviews.json`: reviews, kept word for word. The scrolling review strip above the footer is the only link to the Reviews page (Reviews is intentionally not in the nav).
- `src/data/before-after.json`: Before & After photo slots. See below.
- `src/data/about.md`: Kelsea's bio.
- `src/data/vagaro-widget.html`: paste Kelsea's Vagaro booking widget embed code here. Until it has code, `/book` shows a fallback button to Vagaro.

## Before & After photos
- Photos go in `public/images/before-after/`. A slot in `before-after.json` only appears once its file exists, so empty slots never show.
- `docs/BEFORE-AFTER-PHOTOS.md` lists every slot's filename and service.
- To add a photo: convert it to `.webp` (max about 1200px wide), save it with the slot's filename, fill in `treatments` and `alt` for that entry, then preview it.
- Kelsea must confirm that clients agreed to have their photos posted online.

## Design rules
- Brand colors are CSS variables in `:root` in `src/styles/global.css`. Use the variables, not hex codes.
- `--rose` and `--blush` are for backgrounds, borders and buttons. Never use them for small text. Rose-colored text uses `--rose-deep` so it meets WCAG AA contrast.
- Fonts: Cormorant Garamond for headings (with an italic `<em>` accent word), Jost for body text.
- Put page-specific CSS in a `<style>` block inside that page, not in `global.css`. `.split` is shared by the Home and About pages, so don't change it globally.
- Every button and link gets hover and press (`:active`) states, plus visible `:focus-visible` outlines.
- Check every layout at phone width (about 390px) and desktop width.

## Content rules
- Treatment facts, prices and claims must come from Kelsea (her Vagaro page or what she sends). Don't invent medical claims or results.
- There is no shop on this site. It was removed on purpose.
- Use the Instagram glyph at `public/images/brand/instagram-glyph.png` (from Meta's brand resources). Don't redraw logos.
