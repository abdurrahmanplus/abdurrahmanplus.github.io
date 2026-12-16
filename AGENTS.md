# Project instructions: Al Yaseen Halal Butchery website

## Purpose and audience

- This is the public storefront and information website for Al Yaseen Halal Butchery, a local butcher shop at 138 Haldon St, Lakemba NSW 2195. It helps customers browse broad product categories, prepare an availability enquiry, and find contact details and directions.
- Keep business details accurate. Treat the address, hours, email, phone number and product availability as business-provided information; do not invent or silently change them. Ask for confirmation if a requested edit depends on unverified facts.
- The README notes that the displayed food photography is illustrative stock imagery. Do not present it as photos of the actual shop, staff or products.

## Technical structure

- The site is a static, dependency-free HTML/CSS/JavaScript website. There is no package manifest, framework, bundler or package manager.
- `index.html` contains the page structure and copy, contact and directions links, JSON-LD local business metadata, an enquiry-list drawer, and references to the stylesheet and script.
- `style.css` contains all visual styling and responsive breakpoints.
- `script.js` contains the mobile navigation and current-year footer behavior.
- `README.md` documents local preview, GitHub Pages publishing, contact details and publishing checks. `.nojekyll` is present for static hosting.
- `assets/` is mentioned in the README as a place for future business-owned images or logos, but is not currently present.

## Design and frontend conventions

- Preserve the current clinical editorial design: white and cool off-white surfaces, charcoal text, hairline grey borders, Gelasio serif headings and Inter interface text.
- Keep the clean, single-level navigation and open section spacing. Reuse existing CSS variables and class patterns rather than introducing a framework.
- The layout uses CSS Grid/Flexbox and responsive breakpoints at 980px and 680px (plus a 380px narrow-screen adjustment). Check changed layouts at mobile, tablet and desktop widths; prevent horizontal overflow and keep touch targets usable.
- Meat photography loads from Unsplash and Google Fonts load remotely. The hero has a remote Pexels video source and a static image fallback. Respect reduced-motion preferences; preserve fallbacks if a remote asset is unavailable. Prefer supplied business-owned assets when available, and do not imply stock photography depicts the actual shop or its products.
- Preserve semantic HTML, visible keyboard focus, descriptive link text, accessible names for navigation and map, and reduced-motion support if adding motion. Interactive behavior must work with keyboard and touch.

## Existing content and integrations

- The site includes a dramatic hero, searchable category cards with quick-add controls, an approach section, telephone/email/directions links and a Facebook link.
- `index.html` contains Schema.org `Butcher` structured data and basic description/Open Graph metadata. Keep structured data and visible business details in sync when confirmed details change.
- Existing third-party endpoints are Google Maps directions, Google Fonts, Unsplash images, a Pexels video and Facebook. The client-side basket is an in-memory enquiry list: it does not submit orders, calculate prices, save selections across reloads, accept payments or store customer information. Its email link pre-fills an availability enquiry. Keep this distinction clear unless real commerce functionality is implemented.
- Product categories and descriptions are informational; availability and prices must be confirmed by the shop. Do not invent fixed prices, weights, delivery services, stock guarantees, certifications or product claims.

## Local preview and verification

- Open `index.html` directly in a browser, or from the project root run `python3 -m http.server 8000` and visit `http://localhost:8000`.
- There are no configured build, test, lint or type-check commands. For frontend changes, inspect the affected page in a browser when available and check navigation, links, responsive layouts, console errors and basic accessibility. State clearly when browser verification was not possible.

## Hosting and project requirements

- The README describes GitHub Pages as the intended free static hosting option, deployed from the repository's `main` branch and root directory. Actual repository connection and deployment status have not been established from the files in this checkout.
- After making project changes, create a descriptive, focused Git commit and push it to the configured GitHub repository so changes can be reviewed and reverted. Never rewrite or force-push published history. If this directory is not a Git checkout or has no GitHub remote, do not claim the changes were uploaded; explain what is missing.
- Do not deploy, alter hosting settings or make other externally visible changes unless the user has authorized that action.
