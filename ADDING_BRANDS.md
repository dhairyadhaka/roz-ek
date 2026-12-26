# Adding brands

Add up to 2 a day. At least 1 must be `self` or `in`, because only those can be product of the day. If only one passes, add one. If none passes, add none and say so.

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

**Photo size**: every photo must be at least 900 pixels wide. `node build.js` measures them and stops if one is smaller. Use a larger photo of the same product from the brand's own site, or leave that photo out. If the main photo (`i`) has no larger version, skip the brand. If the build warns that it could not measure a new photo, open the photo and check its width before saving.

**Ratings (`rt`)**: only the number shown for this exact product on the brand's own site. `n` is how many ratings. Leave out `a` if no average is shown, and leave out `rt` if there are no reviews or the page shows two different numbers. Never write a review or copy a customer's words.

Write plainly. No hype, no health or beauty promises stated as fact.

## Before saving
Run `node build.js`. It must finish without errors, and without a warning about the brand you are adding. Change only `brands.json`. Never edit, move or delete existing entries.
