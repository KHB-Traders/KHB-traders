# KHB TRADERS

The official homepage is https://khb-traders.tinkercad083.workers.dev/. Use Node 22.12+ or 24 with npm.

- Run `npm ci` and `npm run dev` for development.
- Run `npm run lint` and `npm run build` before pushing. Vite builds the client, then prerender.mjs renders the same React page into dist/index.html. The production homepage includes headings, contact links and service details without JavaScript.
- Use `npm run preview` to check dist. To check Worker routing locally use `npx wrangler dev` after building.
- The connected Cloudflare Workers build deploys main. The Worker serves dist and redirects HTTP homepage requests and index aliases to the HTTPS root. Keep the domain in worker.mjs, index.html, public/robots.txt and public/sitemap.xml in sync.
- The form uses the existing EmailJS public integration. Its template expects from_name, from_email, phone and message. Intercept the EmailJS POST when testing to avoid sending real emails.
- Manrope is locally hosted under the Open Font License. The two illustrative images are generated, not project photos.
