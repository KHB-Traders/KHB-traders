# KHB TRADERS

The official homepage is https://khbtraders.pages.dev/. Use Node 22.12+ or 24 with npm.

- Run `npm ci` and `npm run dev` for development.
- Run `npm run lint` and `npm run build` before pushing. Vite builds the client, then prerender.mjs renders the same React page into dist/index.html. The production homepage includes headings, contact links and service details without JavaScript.
- Use `npm run preview` to check dist. To check Worker routing locally use `npx wrangler dev` after building.
- Cloudflare Pages project khbtraders automatically deploys main using npm run build and the dist directory. The legacy Workers project khb-traders is connected to the same repository and redirects the old homepage, index aliases and crawler files to Pages. Keep both Google verification tags and synchronize the public domain across index.html, public/robots.txt and public/sitemap.xml.
- The form uses the existing EmailJS public integration. Its template expects from_name, from_email, phone and message. Intercept the EmailJS POST when testing to avoid sending real emails.
- Manrope is locally hosted under the Open Font License. The two illustrative images are generated, not project photos.
