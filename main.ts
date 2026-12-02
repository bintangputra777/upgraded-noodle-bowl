// One Pack, One Seriously Upgraded Bowl — make.fun bounty entry
// Slug: u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.

// Revised: compressed the draft from 1231 chars to fit the 1000-char gate,
// keeping every required element (exact amounts, timed steps, 2 variations,
// 3 tips) and sharpening the tips toward rich/balanced/not-soggy.
const LINE = `GOLDEN TOMATO-EGG NOODLES (1 pack)
Broth boost: 1 tbsp tomato paste, 1 tsp miso, 1/2 tsp sugar, 1 minced garlic clove, 1 tbsp oil. Protein: 80g shrimp (or 100g sliced chicken). Veg: 60g spinach, 40g peas. Egg: 1 beaten. Toppings: 1 tsp chili crisp, 1 sliced spring onion, 1 tsp sesame seeds, 1 lime wedge.
1. Medium heat: fry paste + garlic in oil 2 min, until brick-red.
2. Add 450ml water, boil; whisk in seasoning packet, miso, sugar.
3. Noodles 2 min; add shrimp + peas, 1 min.
4. Drizzle egg in a stream; wait 20 sec, stir once (ribbons).
5. Off heat: spinach 30 sec. Top: chili crisp, spring onion, sesame, lime.
Variations: A) Kimchi-butter: swap paste for 2 tbsp kimchi + 1 tsp butter. B) Coconut curry: add 100ml coconut milk + 1 tsp curry powder, skip miso.
Tips: 1) Noodles 30 sec under packet time — they finish in broth, springy not soggy. 2) Warm bowl with hot water first; broth stays steaming. 3) Lime last, off heat: acid lifts richness without dulling.`;

import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
