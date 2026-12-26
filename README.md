# AP Civilworks, simple site

Seven static pages. No framework and nothing to install.

- **See it:** `npx serve` in this folder, then open the address it prints.
- **Change text, projects, clients or awards:** edit `data.mjs`, then run `node build.mjs`. Do not edit the `.html` files, they are rewritten.
- **Page layouts:** `build.mjs`. **Look:** `style.css`. **Animation, page changes, form:** `main.js`.
- **Team photos:** put them in `img/team/` and run `node build.mjs`. The first by file name is shown large.
- **Contact form:** put a Web3Forms key in `FORM_KEY` in `data.mjs`. Until then the button opens the visitor's email app.
- **Go live:** upload everything except `data.mjs`, `build.mjs`, `logo.mjs` and this file.
