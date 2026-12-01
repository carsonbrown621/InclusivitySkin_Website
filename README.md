# Inclusivity Skin Aesthetics: Website

Website for [Inclusivity Skin Aesthetics](https://www.vagaro.com/inclusivityskinllc), a skincare and laser clinic in Meridian, Idaho. Replaces the business's previous Milkshake link-in-bio site.

**Live site:** _coming soon_

## Tech
- **[Astro](https://astro.build)**: static site generator; pages are components, content lives in data files
- **GitHub Pages + GitHub Actions**: every push to `main` builds and deploys automatically
- **Vagaro booking widget**: real-time appointment booking without a backend
- **Stripe Payment Links**: product checkout with shipping-address collection, no server or secret keys on the site

## Project structure
```
src/
  data/        reviews.json, about.md, services.json…  ← edit content here
  layouts/     shared page shell (fonts, meta tags)
  components/  reusable UI (cards, review marquee, nav)
  pages/       one file per page / route
  styles/      global.css: brand colors & fonts as CSS variables
public/images/ logos, photos, before/after images
docs/          content checklist, brand palette
```

## Run locally
```bash
npm install
npm run dev        # http://localhost:4321/inclusivity-skin
npm run build      # production build into dist/
```

## Brand
| Token | Hex | Use |
|---|---|---|
| cream | `#F8F2E8` | background |
| blush | `#D8BDBA` | soft sections |
| rose | `#BD9191` | buttons / accents |
| rose-deep | `#8A5F5F` | rose text & links (WCAG AA) |
| gold | `#AF9074` | details |
| ink | `#111111` | text |

Fonts: Cormorant Garamond (headings) · Jost (body)
