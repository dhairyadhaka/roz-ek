# Adding brands

Add exactly 1 new brand a day, with its story. This replaces any older instruction that says up to 2. Prefer a `self` or `in` brand, because only those can be product of the day. Keep looking until one passes every check. If none does, add none and say so. If the last entry in `brands.json` already has today's date in India, today's work is done.

This runs with nobody watching. Do not hold a brand back to ask a question: either it passes and goes live, or pick another.

Extra products from the brands are not your job. `add-products.js` finds those every morning. Do not edit `products.json`.

## What qualifies
- New-age: founded in 2010 or later, started and based in India, sells its own physical product on its own website.
- Not on the stock market, not majority-owned by a foreign company, not bought outright by a large company.
- Not already in `brands.json`.
- No alcohol, tobacco, vapes, gambling, medicines, or supplements that claim to treat a condition.
- Mix the categories. Prefer ones with few brands, and smaller, lesser-known makers.

## What to check, on real pages
1. Ownership: search for the brand with "funding", "investors" and "acquired". Read at least one article that says who has put money in.
   - `self`: a source says it is bootstrapped or has no outside investors.
   - `in`: it has investors, and none found is foreign.
   - `for`: any foreign investor, however small. If unsure between `in` and `for`, use `for`.
   - No source either way: skip the brand.
2. Product: use the first in-stock item in the brand's own bestseller list. If there is no list, skip or say honestly in `r` why it was chosen.
3. Open the product page. Take the price in rupees, the exact page link, and the photo link (`og:image`, as https). The photo must be the product itself, not a logo or banner.
4. Facts: use only what a page you read says. Never guess a year, city, founder or number.

## The entry (add at the END of `brands.json`)
| key | meaning |
|---|---|
| id | lower-case-with-hyphens, unique |
| c | marigold, rani, peacock, sky or brick; not the same as the entry before |
| n / b | product name / brand name |
| cat | one of the categories in `check.js` |
| y | year founded, or "" if not confirmed |
| p | "City, State", or "India" if not confirmed |
| m / mt | self, in or for / who the investors are, in a few words |
| r | why this product, e.g. "First in X's bestseller list" |
| pr | price in rupees, number only |
| t | 2 to 3 plain sentences, under 330 characters: who started it, one real detail, what the product is |
| u / i / s | buy link / photo link / link to the ownership source |
| d | the day it was checked, YYYY-MM-DD |
| g | optional: up to 4 more photo links from the same product page |
| rt | optional: the product's own rating on the brand's site, e.g. `{"a":4.8,"n":813}` |

Leave out `bg` and `fit`: the site measures the photo's background by itself. The craft pattern is chosen from the state at the end of `p`, so confirm the city and state from a page you read. Without one, use "India".

**Photos (`i` and `g`)**: clean pictures of the product only. No adverts, text cards, ingredient cards, certificates or before-and-after pictures. You often cannot see them, so go by the file name and description, and leave a photo out when unsure.

**Photo size**: every photo must be at least 900 pixels wide. `node build.js` measures them and stops if one is smaller. Use a larger photo of the same product from the brand's own site, or leave that photo out. If the main photo (`i`) has no larger version, skip the brand. If you cannot open photos where you run, use the width the shop itself states for that photo (`og:image:width`, or the width in the product data), leave out any photo with no stated width, and go ahead when the build only warns that it could not measure. Vercel measures again before anything goes live, and the daily products job removes a photo, or the brand, if it turns out too small.

**Ratings (`rt`)**: only the number shown for this exact product on the brand's own site. `n` is how many ratings. Leave out `a` if no average is shown, and leave out `rt` if there are no reviews or the page shows two different numbers. Never write a review or copy a customer's words.

Write plainly. No hype, no health or beauty promises stated as fact.

## The story (add at the end of `stories.json`)
Write one for each new brand, in the same format as the others: `d`, `h`, `lead`, `nums` (exactly 3 pairs), `parts` (2 to 4 pairs), `money` (`text`, and `bars` with `unit` only when you have real yearly figures), `know`, `fun`, `src` (at least 2 named https links). About 200 words. Use only what pages you read say. If the sources are too thin for a story, leave the story out and still add the brand.

## Before saving
Run `node build.js`. It must finish without errors, apart from photos it could not measure. Change only `brands.json` and `stories.json`. Never edit, move or delete existing entries.
