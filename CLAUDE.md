# Roz Ek

A website that shows one new-age Indian product every day, plus a catalogue. Live at https://roz-ek-product.vercel.app

## Working with the owner
DD is a product manager building this alone, with no technical background. Explain in plain English, define any technical word, recommend one option, keep answers short, and give steps with a clear "done when". He likes a minimal look that shows the product at its best.

## How it works
- Plain HTML, CSS and JavaScript. No framework and nothing to install. `node build.js` turns `brands.json` into the site in `public/`, which is never committed.
- Anything pushed to `main` goes live on Vercel within about a minute.
- `check.js` stops the build when a brand entry is incomplete or repeated, or when a photo is under 900 pixels wide. Photos it cannot reach only give a warning.
- `stories.json` holds the longer story on a brand page, one per brand id, with sources. A brand without one simply shows no story. Keep each under 900 words (a 5 minute read), open and read every source, include one honest note (`know`), and never guess a figure. `check.js` checks the format.
- `crafts.js` draws the craft pattern for each state; it is chosen from the state at the end of a brand's `p`.
- `app.js` has the daily product, close-up viewer, catalogue search and reviews.
- `api/reviews.js` stores reader reviews. `/moderate` is where the owner approves them.

## Rules
- `brands.json` order decides the daily product, counted from 26 December 2026. Add at the end. Moving or removing an entry changes which product shows on later days.
- Say “Indian”, not “Made in India”, for the site as a whole: some brands also make things abroad.
- Follow `ADDING_BRANDS.md` for every new brand. Never guess ownership, prices or ratings, and never write a review.
- Only `self` and `in` brands can be product of the day. No stock-market-listed brands.
- Photos load from the brands' own sites. Do not copy them into this repository.
- Before pushing: run `node build.js`, then check the pages at phone and laptop width.

## A scheduled task also works here
Every day at 5:43 am India time, a scheduled task in DD's Claude account adds up to 2 brands to `brands.json` and pushes to `main`. Pull before you start and before you push. Do not set up a second one.

## Open items (26 December 2026)
- Reader reviews are built but switched off. They need an Upstash Redis store connected to the `roz-ek-product` project in Vercel, and a `REVIEW_KEY` of 12 or more characters that DD types into Vercel himself. Redeploy afterwards.
- The brands have not yet been asked for permission to use their photos.
- Visitor counting (Vercel Analytics) is not set up.
- Blue Tokai's home state is not confirmed, so it uses the general block print.
