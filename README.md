# Dagim Shimelis — portfolio

```sh
pnpm install
pnpm dev
pnpm build
```

Nuxt development and production builds both generate `.nuxt`, as required by the
root TypeScript configuration. Keep only one `pnpm dev` process per worktree and
run production build checks in a separate worktree when the dev server is active.

Sentry: set `NUXT_PUBLIC_SENTRY_DSN` in `.env` and your hosting provider. With a
DSN configured, the Nuxt SDK reports browser and server errors. Confirm delivery
by sending a test exception from each side and checking the Sentry project.

PostHog: copy `.env.example` to `.env`, set your public project token and region,
and add the same variables to your hosting provider. When the token is configured,
the Nuxt module starts PostHog on the client, including in development. It captures
pageviews, route changes, interactions, and browser and server exceptions; session
replay and surveys are disabled. Set `POSTHOG_CLI_API_KEY`, `POSTHOG_CLI_PROJECT_ID`,
and `POSTHOG_CLI_HOST` in Vercel's build environment for source-map upload. The CLI
host is the PostHog app host; `NUXT_PUBLIC_POSTHOG_HOST` is the ingestion host.
Google Analytics and Clarity load after page load and browser idle when their public
IDs are configured; Google Analytics queues the initial pageview before loading its
SDK. Run `node scripts/check-analytics.mjs` to check GA, Clarity, and Vercel
Analytics scheduling.
Vercel Analytics loads only on Vercel deployments (`VERCEL=1` at build time).
ASCII artwork caches its glyphs and uses a CSS reveal at startup; JavaScript animates
only pointer and click interactions. Run `scripts/check-ascii-art.js` in the browser
console at desktop and mobile widths to check those interactions and reduced motion.
The server preserves email markup with Cloudflare's `email_off` comments to avoid
hydration mismatches; `scripts/check-portfolio.js` checks these and footer touch targets.

The portfolio uses a light editorial layout with black-and-white artwork and photography, a sticky selected-work index, and large project imagery. The work archive uses a two-column grid, with one column on phones. The site covers Dagim's background, process, projects, writing, and contact details.

- Colors: paper `#f8f7f4`, ink `#141314`, accent `#fd551d`; surfaces `#f1ede8` and `#e9e2db`; muted text `#665e59`. All artwork and photography render in black and white; the ASCII artwork uses the ink/orange palette, and the OG share image (`public/images/og-portfolio.png`) is monochrome.
- Type: Helvetica Neue (approved substitute for Aktiv Grotesk), self-hosted Geist Mono, and the existing Fractul font for the wordmark. WOFF2 files are served instead of TTFs; Fractul is subset to `dagim` and Space Grotesk to `vidspawn`. Keep the original TTFs to regenerate these subsets if the labels change.
- Project content: `data/projects-list.json`; selection and presentation: `data/portfolio.js`.
- The About and menu portraits use the WebP copy at `public/images/about-image.webp`, loaded lazily, including inside the closed menu. Contact uses `public/images/rebrand/contact-portrait.webp`, framed with a square CSS crop. The workspace section uses `public/images/rebrand/workspace.webp` with a 4:5 crop and a black-and-white CSS filter.
- The ASCII renderer accepts an image through `src`. The hero uses Vermeer's *Girl with a Pearl Earring*; the footer uses the hands from Michelangelo's *The Creation of Adam*. Both use cropped public-domain artwork. Hover to distort the glyphs; click or press Enter/Space to invert the shading. Reduced motion switches the shading without animation. Run `scripts/check-ascii-art.js` in the homepage console to check all three artworks.
- Geist Mono's SIL Open Font License is included in `public/fonts/geist-mono/LICENSE`.

Paste `scripts/check-portfolio.js` into Chrome DevTools' console on `/` and `/projects/list` to check content, navigation, artwork, filters, project grid layout, and image loading. Repeat at desktop and mobile widths. Test the menu's Escape key and focus return manually. Motion respects `prefers-reduced-motion`. The footer includes a Back to top link.
