# Helping with the numbers

Anyone can help. You do not need to know how to code: a boss clear is worth the most.

Questions or input? Reach out to **`@h4`** on Discord, no GitHub account needed.

## Send a boss clear

[Open an issue](../../issues/new/choose) and pick "A real boss clear". We need the class, the boss, your HEXA score, the date and roughly how much time you used. Runs that just failed help as well. Most wanted:

- clears in GMS since 11 November 2026 (less boss HP, 20 minutes)
- Kanna, Hayato, Lynn, Mo Xuan, Sia Astelle and Erel Light, which Korea does not have
- the Black Mage, the Grandis bosses and Mayrin

Please leave out character names. Everything here is public.

## Change something yourself

1. Fork the repo and make your change in a branch.
2. Run `npm test`. It needs Node 20 or newer and nothing to install.
3. Open a pull request against `main`. Say what is wrong now, what you changed and where the number comes from (a clear, a test in the game, patch notes, a wiki page).

Every pull request is reviewed before it goes in.

## What we can take

- **A source for each number.** Your own test or clear counts, if you say how you did it.
- **Nothing copied from another calculator.** No tables, page code or results of Maplescouter or any other site. A score that a player posted with their own clear is fine.
- **One subject per pull request.** That makes it quick to check.

The files in `data/` are worked out from all clears and tests together, so a number changed there by hand is overwritten by the next update. If one looks wrong, tell us the clear or the test behind it and it goes into the next calculation. `formula.mjs`, the tests, the examples and the texts can be changed directly.
