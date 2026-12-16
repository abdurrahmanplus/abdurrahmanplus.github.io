# Project instructions: Al Yaseen Halal Butchery website

## Purpose and audience

- This is the public information website for Al Yaseen Halal Butchery, a local butcher shop at 138 Haldon St, Lakemba NSW 2195. It serves local and prospective customers looking for the product range, contact details, opening hours, directions and customer feedback.
- Keep business details accurate. Treat the address, hours, email, phone number and product availability as business-provided information; do not invent or silently change them. Ask for confirmation if a requested edit depends on unverified facts.
- The README notes that the displayed food photography is illustrative stock imagery. Do not present it as photos of the actual shop, staff or products.

## Technical structure

- The site is a static, dependency-free HTML/CSS/JavaScript website. There is no package manifest, framework, bundler or package manager.
- `index.html` contains the page structure and copy, contact and map links, JSON-LD local business metadata, and references to the stylesheet and script.
- `style.css` contains all visual styling and responsive breakpoints.
- `script.js` contains the mobile navigation and current-year footer behavior.
- `README.md` documents local preview, GitHub Pages publishing, contact details and publishing checks. `.nojekyll` is present for static hosting.
- `assets/` is mentioned in the README as a place for future business-owned images or logos, but is not currently present.

## Design and frontend conventions

- Preserve the existing editorial identity: forest green, warm cream and muted gold palette; DM Sans body/interface type; Playfair Display headings; generous whitespace; restrained decorative marks; food photography with warm tones.
- Keep existing section order, anchor IDs, class naming patterns, and the single-page navigation unless the task calls for a redesign. Reuse the established CSS variables and component-like class patterns rather than introducing a framework.
- The layout uses CSS Grid/Flexbox and responsive media queries at 900px, 680px and 380px. Check new or changed layouts at mobile, tablet and desktop widths; prevent horizontal overflow and ensure touch targets remain usable.
- Images currently load from Unsplash, and Google Fonts are loaded remotely. Respect existing image alt text and lazy-loading conventions. Prefer supplied business-owned assets when available; optimize any new assets and do not misrepresent the business.
- Preserve semantic HTML, visible keyboard focus, descriptive link text, accessible names for navigation and map, and reduced-motion support if adding motion. Interactive behavior must work with keyboard and touch.

## Existing content and integrations

- The site includes range cards, an approach/story section, a gallery, customer feedback, contact details, opening hours, a Google Maps embed, telephone/email/directions links and a Facebook link.
- `index.html` contains Schema.org `Butcher` structured data and basic description/Open Graph metadata. Keep structured data and visible business details in sync when confirmed details change.
- Existing third-party endpoints are Google Maps, Google Fonts, Unsplash images and Facebook. No payment, ordering, customer data storage, form backend or analytics integration is present. Do not imply that an enquiry form or online ordering works unless implemented.
- Do not fabricate reviews, certifications, statistics, business claims or availability. The README currently says feedback should be genuine and added only with permission; preserve that requirement.

## Local preview and verification

- Open `index.html` directly in a browser, or from the project root run `python3 -m http.server 8000` and visit `http://localhost:8000`.
- There are no configured build, test, lint or type-check commands. For frontend changes, inspect the affected page in a browser when available and check navigation, links, responsive layouts, console errors and basic accessibility. State clearly when browser verification was not possible.

## Hosting and project requirements

- The README describes GitHub Pages as the intended free static hosting option, deployed from the repository's `main` branch and root directory. Actual repository connection and deployment status have not been established from the files in this checkout.
- After making project changes, create a descriptive, focused Git commit and push it to the configured GitHub repository so changes can be reviewed and reverted. Never rewrite or force-push published history. If this directory is not a Git checkout or has no GitHub remote, do not claim the changes were uploaded; explain what is missing.
- Do not deploy, alter hosting settings or make other externally visible changes unless the user has authorized that action.
