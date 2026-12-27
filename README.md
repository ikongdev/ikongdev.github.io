# Jericho C. Rebadajo | IT Student & Developer

A React and Vite portfolio with a responsive masthead, hero, Selected Projects, About Me, Skills & Tools, Currently Learning, Contact, and footer.

## Local development

- `npm ci` installs the locked dependencies.
- `npm run dev` starts the local development server.
- `npm run lint` checks the source with ESLint.
- `npm run build` creates the production site in `dist/`.
- `npm run preview` serves the production build locally.

## Branding and deployment

The JR mark lives in `public/favicon.svg`, with a multi-size ICO, PNGs and an opaque Apple touch icon. The 1200 × 630 social card in `public/og-image.png` uses the finished WebP portrait. Social crawlers read the metadata in the built HTML without running React.

1. Set `VITE_SITE_URL` in the hosting service's **build environment** or in an ignored `.env.production.local`. Use the full public HTTPS address, including the portfolio's folder if hosted under a subpath. Omit query parameters and fragments. Keep the three EmailJS values configured separately.
2. Run `npm run build` after changing the address. Vite uses the URL path as its asset base, adds the canonical link and Open Graph URL, and makes both social image URLs absolute. It also writes `dist/sitemap.xml` for the single page and lists it in `dist/robots.txt`.
3. Without a URL, the build assumes the site root, uses `/og-image.png` for local previews and emits a permissive `robots.txt`. It omits the canonical link, Open Graph page URL and sitemap until the real address is known.
4. Before publishing, check the built HTML and serve only `dist/`. Crawlers look for `robots.txt` at the domain root. For a subfolder deployment, add the generated sitemap line to the host's root robots file if you control it.
5. After publishing, check that the canonical URL, preview image, CV and sitemap are publicly accessible. Test the share preview and check the live origin against any EmailJS domain restrictions.

## Project structure

`src/components` contains the page sections and reusable components. Edit `src/data/projects.js` to update the project descriptions, technologies, previews, and links. The browser selects a local preview from `src/assets/projects` based on screen width and pixel density.

`About.jsx` includes the introduction, education, skills, and learning panel. Edit the category and icon arrays in `Skills.jsx` to update the skills list. `TechnologyIcon.jsx` selects the desktop or mobile Figma export from `src/assets/skills`.

`src/styles` contains shared colors, font declarations, and component styles. The local fonts, icons, and transparent WebP portraits are in `src/assets`. The desktop and mobile portraits include their Figma masks and fades. The original photo and working layers stay local in `src/assets/portrait` and are excluded from Git and the production build. Font and icon licenses ship with the site in `public/licenses`.

The navigation links float at the top as you scroll. They and Back to Top use page anchors and respect reduced-motion preferences. The Hero and Contact sections share the links in `src/data/contact.js`. Download CV downloads `public/Jericho_Rebadajo_CV.pdf`.

## Motion and interactions

- `src/motion/useReveals.js` coordinates the Hero entrance and one-time scroll reveals with Motion for React. The Hero text starts after 280 ms, with 80 ms between items. The final icon finishes at 1.54 seconds. Keyboard focus immediately finishes a reveal around the focused control.
- `src/motion/letterMask.js` measures the original text and builds one animated clipping mask for each word. Each letter takes 700 ms, starting 55 ms after the previous one. The mask is removed when the word is visible.
- `src/motion/PointerEffects.jsx` uses damped springs for the cursor and limits button movement to 4 px. These effects require a fine, hover-capable pointer and are disabled on touch devices.
- `src/styles/interactions.css` controls the navigation underline, color changes, press feedback, 1.05× preview zoom, icon lift, and 42-second React logo rotation. Rotation pauses offscreen. Reduced motion skips the entrance, rotation and pointer effects.
- `src/components/Navbar.jsx` updates the active link during native scrolling. About and Skills share one desktop row, so selecting Skills keeps it active while that row is in view.

## EmailJS setup

Without all three settings, Send Message stays disabled and visitors can email Jericho directly.

1. Connect an email service in EmailJS and create a contact template. Set the recipient to `jerichocrebadajo@gmail.com` and use the connected service's sender address.
2. Set the sender name to `{{user_name}}` and Reply-To to `{{user_email}}`. Include `{{message}}` in the message body. Keep the recipient fixed.
3. Copy `.env.example` to `.env.local` and enter `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`. Vite exposes these values in the browser. Never enter a private key or password.
4. Restart the development server after changing the values. For a hosted build, set the same variables in the build environment and rebuild.

`Contact.jsx` uses [EmailJS sendForm](https://www.emailjs.com/docs/sdk/send-form/). It clears the fields only when EmailJS accepts the request. A failed request keeps the message available for retry.
