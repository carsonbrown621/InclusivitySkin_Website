import { defineConfig } from 'astro/config';

// While the site lives at <username>.github.io/inclusivity-skin, `base` must match the repo name.
// When Kelsea's custom domain is connected: set `site` to 'https://<her-domain>',
// delete the `base` line, and add public/CNAME containing just the domain.
export default defineConfig({
  site: 'https://carsonbrown621.github.io',
  base: '/InclusivitySkin_Website',
});
