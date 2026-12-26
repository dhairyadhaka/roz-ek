# Roz Ek

One new-age Indian product, every day. Live at https://roz-ek-product.vercel.app

- `brands.json`: every brand. Order matters: new brands go at the END, and existing entries are never moved.
- `build.js`: turns the list into the website. `check.js` stops the build if an entry is wrong.
- `ADDING_BRANDS.md`: the rules for choosing a brand.
- `crafts.js`: the craft pattern for each state.
- `api/reviews.js`: reader reviews. Off until a Redis store is connected in Vercel and `REVIEW_KEY` (a password of 12 or more characters) is set. Reviews are approved at `/moderate`.
- `style.css`, `app.js`: the look and the animations.

Vercel runs `node build.js` and updates the live site each time a change reaches the main branch.

Brands are added every morning by a scheduled task that follows `ADDING_BRANDS.md`.
