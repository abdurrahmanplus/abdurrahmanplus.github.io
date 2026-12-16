# Al Yaseen Halal Butchery

A responsive storefront and information website for Al Yaseen Halal Butchery at 138 Haldon St, Lakemba NSW 2195. Visitors can browse product categories and prepare an availability enquiry. The selection list does not place or process orders.

## Project files

- `index.html` — page content, contact links, directions and local business metadata.
- `style.css` — responsive layout, typography, colours and visual styling.
- `script.js` — mobile navigation, product search, enquiry list and current-year footer.
- `AGENTS.md` — project-specific development instructions.
- `.nojekyll` — present locally for static hosting.

The project has no package manager, build step or external JavaScript dependencies.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server 8000` from the project directory and visit `http://localhost:8000`.

## Enquiry list and product details

The client-side list is an enquiry aid only. It does not calculate prices, reserve stock, place orders, accept payment or save selections across reloads. Its email link opens a pre-filled draft that the visitor must send from their own email app. The shop should confirm availability and pricing by phone or email.

Current contact details shown:

- **Phone:** (02) 8065 2500
- **Email:** Abusaadhvn@gmail.com
- **Address:** 138 Haldon St, Lakemba NSW 2195
- **Facebook:** https://www.facebook.com/alyaseenhalalbutchery/

## Images and video

Food imagery is illustrative stock media from Unsplash; it does not depict verified shop premises, staff or current inventory. The hero video is served from Pexels. These remote assets require an internet connection, and the hero has a static image fallback.

## GitHub Pages

The site is static and can be published from the repository's `main` branch and root directory using GitHub Pages. No paid hosting or package installation is required. Confirm that business details are accurate before publishing.
