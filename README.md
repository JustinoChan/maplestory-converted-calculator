# MapleStory Converted Calculator

A damage score and boss clear % for **all 54 MapleStory classes in GMS**, also the six that Korea does not have: Kanna, Hayato, Lynn, Mo Xuan, Sia Astelle and Erel Light.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/comparison-dark.svg">
  <img src="images/comparison-light.svg" alt="Clear % on Chaos Kalos for the six classes Korea does not have. Each class has a higher % when its own damage in GMS is counted. The numbers are in the table further down." width="760">
</picture>

> **Our clear data is still small, so take every % as an estimate.** The score rests on 304 solo clears, the boss lines and class numbers on about 850, all from Korea. Of the 47 boss lines 8 rest on 34 or more solo clears each, 16 on five to 19, 4 on one to four together with HP, 6 on older clears together with HP, and 13 on HP and mechanics alone. From GMS we have twelve solo clears with a posted score, all from before the bosses changed on 11 November 2026, and one newer one with only a Combat Power. [Send us yours](../../issues/new/choose). A failed run with the HP that was left helps too: eleven Korean ones with 5% or less are in the boss lines.

One readable file, [`formula.mjs`](formula.mjs), with its numbers next to it and no packages. It is the calculation behind the Lucid Ledger website, which is not open yet.

- [What it adds for GMS](#what-it-adds-for-gms)
- [What Korean data does not show](#what-korean-data-does-not-show)
- [How exact is it?](#how-exact-is-it)
- [Use it](#use-it)
- [How it works](#how-it-works)
- [Where the numbers come from](#where-the-numbers-come-from)

## What it adds for GMS

The idea of one score for your whole character comes from [Maplescouter](https://maplescouter.com), the calculator most players use. The score here is on a scale like theirs, so 60,000 means about the same. The formula and the numbers are our own, see [where they come from](#where-the-numbers-come-from).

A score like that counts every class the same, and boss lines come from Korea. For GMS that leaves out two things:

1. **Class.** With the same score some classes deal more than others. In GMS boss tests Kanna deals 27% more than the median Korean class. For the classes that Korea has, real clears say it too, though the differences come out a third smaller. That is why Kanna counts 20% here, before attack speed.
2. **Attack speed 10.** Korea stops at 8. In GMS you reach 10 with the Extreme Green Potion.

The same invented character as each of the six classes, with every HEXA core at 30. Left counted like the average Korean class, **right with what the class does in GMS**:

<!-- bosses -->

| Class | HEXA score | Class damage | Chaos Kalos | Extreme Seren | Hard First Adversary | Normal Limbo |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Lynn (Awaken bug)** | 93,337 | +26% | 104% → **131%** | 70% → **88%** | 61% → **77%** | 83% → **104%** |
| **Kanna** | 94,100 | +26% | 106% → **134%** | 71% → **90%** | 63% → **79%** | 85% → **107%** |
| **Erel Light** | 93,172 | +23% | 103% → **126%** | 69% → **85%** | 61% → **75%** | 82% → **101%** |
| **Hayato** | 95,307 | +20% | 110% → **132%** | 74% → **89%** | 65% → **78%** | 88% → **106%** |
| **Sia Astelle** | 93,102 | +19% | 103% → **122%** | 69% → **82%** | 61% → **72%** | 82% → **98%** |
| **Mo Xuan** | 93,241 | +18% | 103% → **121%** | 69% → **82%** | 61% → **72%** | 82% → **97%** |
| **Lynn** | 93,337 | +11% | 104% → **115%** | 70% → **77%** | 61% → **68%** | 83% → **92%** |

<!-- /bosses -->

- The class damage of these six is from GMS boss tests, next to the average Korean class, with the gain from attack speed 10 on top. Those are real tests, but often with one tester per class. The other 48 classes also have [the clears that Korean players posted](DETAILS.md#5-class-and-attack-speed).
- Lynn is there twice. With somebody else in the party a bug lets her use [[Focus] Awaken](https://maplestorywiki.net/w/(Focus)_Awaken) on herself at full strength. The formula counts her without it. Say `awakenBug: true` if you use it. One person tested it on bosses, and NEXON can fix it at any time.
- Kaling is left out on purpose. Her mechanics decide more than damage.

On the website it looks like this (a made-up Kanna, weaker than the one above):

![Boss page of a made-up Kanna on Lucid Ledger](images/kanna-bosses.png)

<details><summary>The 48 classes that Korea has</summary>

<!-- all -->

| Class | HEXA score | Class damage | Chaos Kalos |
| --- | ---: | ---: | ---: |
| Xenon | 87,887 | +17% | 103% |
| Cadena | 87,459 | +15% | 100% |
| Khali | 91,266 | +14% | 110% |
| Ark | 96,066 | +13% | 128% |
| Mercedes | 92,008 | +12% | 111% |
| Kain | 90,960 | +11% | 107% |
| Zero | 97,252 | +11% | 130% |
| Thunder Breaker | 91,797 | +10% | 109% |
| Illium | 88,238 | +9% | 97% |
| Aran | 91,395 | +9% | 106% |
| Blaster | 95,788 | +9% | 121% |
| Shadower | 91,776 | +8% | 107% |
| Hero | 95,826 | +8% | 121% |
| Shade | 90,056 | +8% | 101% |
| Demon Avenger | 28,519 | +8% | 6% |
| Corsair | 94,821 | +7% | 116% |
| Buccaneer | 93,712 | +7% | 112% |
| Kinesis | 90,974 | +6% | 102% |
| Night Walker | 94,134 | +5% | 112% |
| Lethe | 96,336 | +5% | 119% |
| Angelic Buster | 96,741 | +5% | 121% |
| Adele | 93,029 | +5% | 107% |
| Demon Slayer | 98,110 | +5% | 125% |
| Night Lord | 95,999 | +4% | 116% |
| Wind Archer | 86,761 | +3% | 88% |
| Arch Mage (Fire, Poison) | 93,070 | +3% | 106% |
| Luminous | 95,438 | +3% | 114% |
| Lara | 93,967 | +3% | 108% |
| Battle Mage | 87,289 | +2% | 88% |
| Marksman | 91,144 | +2% | 99% |
| Arch Mage (Ice, Lightning) | 92,026 | +2% | 102% |
| Dark Knight | 95,764 | +2% | 113% |
| Kaiser | 91,777 | +1% | 100% |
| Hoyoung | 91,754 | +1% | 100% |
| Blaze Wizard | 93,655 | +1% | 106% |
| Wild Hunter | 86,149 | +1% | 84% |
| Bishop | 92,321 | +1% | 102% |
| Dawn Warrior | 92,089 | +1% | 101% |
| Bow Master | 92,530 | +1% | 102% |
| Cannoneer | 91,505 | +1% | 99% |
| Ren | 98,067 | +1% | 121% |
| Dual Blade | 92,566 | +0% | 101% |
| Evan | 88,628 | -1% | 89% |
| Phantom | 95,293 | -1% | 109% |
| Mihile | 91,049 | -2% | 95% |
| Pathfinder | 94,137 | -2% | 104% |
| Paladin | 94,808 | -2% | 106% |
| Mechanic | 96,267 | -10% | 102% |

<!-- /all -->

The same stats for everybody, so classes that need other stats look worse than they are: Demon Avenger (HP) and Xenon (three stats). Blaster, Corsair and Lethe have no boss test, so they rest on clears alone.

</details>

## What Korean data does not show

Our curve, the usual stats and the boss lines come from Korean characters. Some of what you have in GMS does not exist there:

- **Familiars.** [Korea has none, and neither has MapleSEA](https://maplestorywiki.net/w/Familiars). In GMS their lines give Boss Damage, Ignore Defense and more.
- **Heroic worlds.** Korea closed its last ones in 2024. [In a Heroic world](https://maplestorywiki.net/w/Reboot_World) you have no Bonus Potential and no trading. Instead a passive gives you final damage by level, 45% from level 250.

So two characters with the same Combat Power can have quite different stats in GMS and in Korea. What that means for you:

- **Type your full stats if you can.** From Combat Power alone the formula has to assume the stats that a Korean character has with it.
- **Set `heroic: true` for a Heroic character** (on the website it is the Reboot / Heroic button). The stat window leaves that final damage out, so without it a level 250+ character with typed stats misses 45% final damage.
- **With Combat Power alone it is not added again,** because the game already counts it there. Seven Heroic characters whose players posted a score and a Combat Power [show this](DETAILS.md#from-combat-power-alone).

## How exact is it?

Compared with real players who posted their Maplescouter score next to a boss clear. We looked up their gear and skills with NEXON's Open API and worked out the score with this formula:

| What | Half within | Nine in ten within |
| --- | ---: | ---: |
| Score from full stats, 107 Korean characters | 0.8% | 3.5% |
| Score from Combat Power and HEXA levels, 304 Korean clears, each left out of the numbers it was tested on | 1.0% | 3.3% |
| Score from Combat Power below 80 million, 56 characters | 2.4% | 12.1% |
| Damage a solo clear needed, by the class and the boss, 727 clears left out one fifth at a time | 3.4% | 11% |
| The same for 96 clears that we found only after the numbers were done | 3.4% | 11% |

Five strong GMS characters whose players posted both their Combat Power and their Maplescouter score: from the Combat Power alone, with the HEXA levels we take as usual at that Combat Power (the posts do not name them), our score is −0.7% for [Lynn](https://www.youtube.com/watch?v=YpErqg_CY1w), −1.2% for [Kanna](https://www.youtube.com/watch?v=ACsrHzDBPhY), −3.7% for [Night Lord](https://www.youtube.com/watch?v=0XL4IcvNjFk), who plays in a Heroic world, +2.2% for [Adele](https://www.youtube.com/watch?v=MdpYPltYsvI) and +1.7% for [Khali](https://www.youtube.com/watch?v=SVDr5l4M22E). Part of that is the 2% less damage that we count for GMS, about 0.6% of score, because Maplescouter counts everybody with Korean skills.

Part of the difference is not the formula: gear changes between the clear and the day NEXON saves the character. That is why the 25 clears of Hard Kaling in that archive are left out everywhere, 22 of them here. Their scores are all near 100,000, but the saved characters have up to 2.6 times the Combat Power that goes with it, and all other clears of her say she needs more. No other boss shows that. With them the second line would say 1.1% and 5.4%. We also chose the settings of the fit by this test, on the same 304 clears, so for new players it may be a little worse.

**A boss % is further off than a score.** Damage grows faster than the score: 1% of score is about 2.5% of damage below 80,000, 3% at 100,000 and 4% at 120,000.

**Boss lines.** One model reads about 850 solo clears that Korean players posted with their score since 18 June 2026. It works out the line of each boss, how strong each class is, and how much damage players had to spare. [How it works](DETAILS.md#7-boss-lines). We tested it on the eight bosses with the most clears, by hiding all but a few of them:

| Clears left | Line off by |
| ---: | ---: |
| 0, only HP and the boss's other difficulties | 2.2% |
| 1 | 1.5% |
| 2 to 4 | 1.0% |
| 8 | 0.4% |
| 16 | 0.3% |

On all 23 lines with clears and a known fight, HP is 3.5% off. If other difficulties of the boss have clears it is 1.5% off, and 1.1% with one clear of its own. The least certain line is Damien, about 4.5%: his four older clears disagree. The easier Lucids are next with 3.4%.

<details><summary>All lines: the score that just clears the boss alone in its time limit</summary>

± is how far off the line itself can be, in % of score, by the count of the model. We checked that on 23 lines by hiding their own clears: 18 came back within their ±, all within twice that. Those lines are all above 25,000. Below, the score itself is less tested, and that is not in the ±. It also says nothing about how well you play.

<!-- lines -->

| Boss | Line | ± | From |
| --- | ---: | ---: | --- |
| Normal Lotus | 3,210 | 2.1% | HP and mechanics |
| Hard Lotus | 12,010 | 2.1% | older solo clears and HP |
| Extreme Lotus | 64,190 | 0.7% | 36 solo clears |
| Normal Guardian Angel Slime | 5,580 | 2.9% | HP and mechanics |
| Chaos Guardian Angel Slime | 20,110 | 2.2% | older solo clears and HP |
| Normal Damien | 2,870 | 4.5% | HP and mechanics |
| Hard Damien | 12,440 | 4.3% | older solo clears and HP |
| Easy Lucid | 6,080 | 3.4% | HP and mechanics |
| Normal Lucid | 8,230 | 3.4% | HP and mechanics |
| Hard Lucid | 21,180 | 2.4% | 7 solo clears |
| Easy Will | 7,080 | 3.1% | HP and mechanics |
| Normal Will | 8,450 | 3.1% | HP and mechanics |
| Hard Will | 16,780 | 2.6% | older solo clears and HP |
| Normal Gloom | 8,580 | 3.0% | HP and mechanics |
| Chaos Gloom | 16,900 | 2.5% | older solo clears and HP |
| Normal Darknell | 8,220 | 3.1% | HP and mechanics |
| Hard Darknell | 17,610 | 2.5% | 1 solo clear and HP |
| Normal Verus Hilla | 14,170 | 2.1% | older solo clears and HP |
| Hard Verus Hilla | 18,970 | 1.4% | 4 solo clears and HP |
| Hard Black Mage | 26,820 | 1.2% | 14 solo clears |
| Extreme Black Mage | 94,690 | 0.5% | 14 solo clears |
| Normal Seren | 25,880 | 1.4% | 5 solo clears |
| Hard Seren | 37,170 | 0.7% | 13 solo clears |
| Extreme Seren | 105,630 | 0.2% | 43 solo clears |
| Easy Kalos | 29,660 | 0.9% | 7 solo clears |
| Normal Kalos | 47,550 | 0.6% | 17 solo clears |
| Chaos Kalos | 91,650 | 0.2% | 104 solo clears |
| Extreme Kalos | 133,860 | 0.9% | HP and mechanics |
| Easy First Adversary | 34,090 | 0.9% | 9 solo clears |
| Normal First Adversary | 52,280 | 0.6% | 15 solo clears |
| Hard First Adversary | 108,560 | 0.2% | 80 solo clears |
| Extreme First Adversary | 141,160 | 0.8% | HP and mechanics |
| Easy Kaling | 39,650 | 0.8% | 14 solo clears |
| Normal Kaling | 70,460 | 0.9% | 5 solo clears |
| Hard Kaling | 106,730 | 0.1% | 157 solo clears |
| Extreme Kaling (party) | 98,860 | 0.8% | HP and mechanics |
| Easy Bellona | 43,430 | 1.0% | 11 solo clears |
| Normal Bellona | 86,140 | 0.4% | 58 solo clears |
| Hard Bellona | 124,290 | 0.3% | 34 solo clears |
| Normal Malefic Star | 68,480 | 0.6% | 12 solo clears |
| Hard Malefic Star | 117,220 | 0.3% | 19 solo clears |
| Normal Limbo | 98,970 | 1.0% | 2 solo clears and HP |
| Hard Limbo | 119,160 | 0.2% | 36 solo clears |
| Normal Baldrix | 105,520 | 1.2% | 1 solo clear and HP |
| Hard Baldrix | 129,170 | 0.4% | 8 solo clears |
| Normal Jupiter | 109,740 | 0.5% | 11 solo clears |
| Hard Jupiter (party) | 123,670 | 1.0% | HP and mechanics |

<!-- /lines -->

</details>

Please keep in mind:

- **The % is about damage only.** 100% means enough damage in the time limit when you play well. It does not know mechanics, deaths or time spent dodging.
- **The scale is not independent.** The scores behind the clears are the ones that players saw on Maplescouter, and many try a boss once it shows them 100%. So a very good player can clear with less than our line.
- **Two bosses have a party's line** (`party` in the result): Extreme Kaling and Hard Jupiter. 100% there means that a full party of players like you has enough damage.
- **In GMS, plan on 120 to 150%.** 100% is just enough damage if no mistake costs you any. We checked twelve GMS solo clears of eleven classes whose players posted their score. Whoever won had enough damage, so all should have 100% or more by our count. Eleven do, with 106 to 205%. One does not: a Zero beat Extreme Lotus with what we call 87%. The middle is 131% ([the list](DETAILS.md#5-class-and-attack-speed)). All twelve are from before the bosses changed on 11 November 2026. The closest one since then is [a Kanna at Hard Bellona](https://www.youtube.com/watch?v=F_XDoGdvGu4) with one second left and 1.0 billion Combat Power in a Heroic world: 128% if all her cores are at 30, and 102% if Kanna counted like the average class. Two older minimum clears of a Battle Mage, also with only a Combat Power, come out at [148 to 177%](DETAILS.md#5-class-and-attack-speed). So few runs cannot say how much of that is the class number and how much the player, so newer ones help a lot: [send a clear](../../issues/new/choose). A class, a boss, your Combat Power and a time are enough.
- **The same stats count 2% less here than in Korea.** It was 11% up to version 2.4.0, and that was too much. Two things say so now. Korea's patch of September 2026, which GMS does not have yet, gave [the average class only about 1%](https://www.inven.co.kr/board/maple/5974/7162098) on a dummy. And six classes have solo clears of the same boss from the same months in GMS and in Korea: the same score did 2% less in GMS in the middle, with its attack speed taken out ([the pairs](DETAILS.md#5-class-and-attack-speed)). Five of the six are between 4% less and 2% more. The Paladin is 40% less, which may be the player. The old number came from counting clears of 2024 forward by a rate that we had only measured on newer ones.
- **Hard Lucid depends on your burst.** Her last phase is one burst of 45 seconds. So there, and only there, the % also counts how much of its damage your class deals in one burst: a Kanna 19% more than the median class, a Bow Master 14% more, a Kaiser 14% less ([all of them](DETAILS.md#5-class-and-attack-speed)). [A Bow Master did it with 18,800](https://www.inven.co.kr/board/maple/2296/182443), Lethes needed 21,260 to 23,030. The burst tests are from strong characters. With low HEXA levels yours may be weaker.
- **Kaling and Mayrin have a lot of luck in them.** What they do in a run decides more than a few % of damage. Take their % with care. Mayrin, the boss of the Challenger worlds, is only on the website.
- **Kanna has luck in her too.** Her Shikigami give each other free skills by chance. Her class number is the average of whole test runs, and over a long fight the luck [evens out](DETAILS.md#5-class-and-attack-speed). One burst can be far stronger or weaker, so take her % at Hard Lucid with care, which rests on the average burst.
- **Hard Darknell** is the least certain line with a clear behind it: one Hero with 14,600, where HP, older clears of eleven classes and a list of 2024 say 17,500 to 19,100. For Gloom and the Guardian Angel Slime we had to guess how much of the damage falls into the moments when they take more. That can move what HP says by about 5% either way. Older clears of the hard versions and a list of minimum scores from 2024 hold their lines, to about 2.5% there and 3% for the normal ones.
- **What each HEXA core is worth is measured for 47 classes,** by one to three players each, in NEXON's own training room or on a dummy. Adele gets the average of those, because no test of theirs turned up yet. So do Kanna, Hayato, Lynn and Mo Xuan, with their own Origin and Ascent. Sia Astelle and Erel Light have one test each. GMS has the skills from before Korea's update of September 2026, and [only tests from before it](DETAILS.md#3-hexa-levels) show those. For six of the 47 classes we have none yet, so theirs are less certain: Cannoneer, Corsair, Dark Knight, Evan, Shadower and Wind Archer.
- **The Ascent skill counts for a fight of 20 minutes.** It can be used [three times in a boss battle](https://maplestorywiki.net/w/HEXA_Matrix), so there it is a little less than 2% of the damage. In a fight of 10 minutes it is worth about twice as much.
- Scores above about 145,000 are beyond every clear we have.
- **Low scores rest on few clears.** Of the 304 clears behind the curve 19 are below 60,000 and 2 below 45,000. Down there it follows dummy tests. A line near 10,000 that rests on HP moves by about 5% when we draw the players again, on top of the error of HP itself.
- **Below about 22,000 our score may read higher than Maplescouter's.** Four Korean players posted scores of 13,000 to 16,400 with 14 to 16.8 million Combat Power. With the cores that are usual there we would say 19,300 to 21,100. Two of them were new characters in a Challengers World and one had a class that was only just out, so fewer cores and less ignored defence may explain a part. From 25,000 up the same check on 26 players is within 5% for half of them and within 16% for all. The boss % suffers less, because the line of an easy boss comes mostly from its HP, through the same curve as your score.

## Use it

```js
import { calculate } from './formula.mjs';

const result = calculate('kanna', {
  level: 285, arcaneForce: 1350, sacredForce: 660,
  attackSpeed: 10,                                // 10, 9 or 8
  hexa: { origin: 30, ascent: 20, mastery1: 30 }, // levels, the others count as 0
  stats: {                                        // from the stat window, without buffs
    main: { base: 6200, pct: 610, flat: 27000 }, second: { base: 3100, pct: 120, flat: 600 },
    attack: 3650, attackPct: 111, damagePct: 85, bossDamagePct: 460,
    critDamagePct: 105, critRatePct: 100, iedPct: 96,
  },
});
result.hexaScore;       // the score
const kalos = result.bosses.find((boss) => boss.name === 'Chaos Kalos');
kalos.percent;          // clear % for your class in GMS
kalos.asAverageClass;   // clear % with every class counted the same
```

- Only know your Combat Power? Give `combatPower: 250_000_000` instead of `stats`.
- Shadower, Dual Blade and Cadena have a second secondary stat, and Xenon a third stat: `third: { base, pct, flat }`. For Demon Avenger `main` is HP and `second` is STR.
- `npm run example` prints a Kanna next to a Bishop with the same stats. `npm test` runs the checks. Node 20 or newer, nothing to install.
- Without a `form` it assumes the usual setup for bosses: a full set of buffs, links, Legion, guild skills at 15 and Lv 5 boss rings.

Not your setup? Say what is different:

```js
calculate('hero', {
  ...character,
  form: {
    buffs: { sayram: 0, vip: 0, blueStar: 1, tempering: 0, wildHunter: 5 }, // 0 = off, see BUFFS for all of them
    guild: { boss: 10, damage: 10, crit: 8, ignoreDefence: 5 },
    missingLinks: ['kain'], restraintRing: 4, continuousRing: 0,
    oneHanded: true, statusDamagePct: 7, cooldownPct: 5, // usual: false, 14 and 6, so less than that lowers the score
    destinyStage2: false,                                // true with a Destiny weapon at stage 2
  },
  liberated: false,    // no Genesis or Destiny weapon. Without this line: you have one from level 265
  heroic: true,        // Reboot / Heroic final damage. Added to stats, Combat Power has it already
  classDamagePct: 20,  // your own number for the class instead of the tested one
  cooldownSkipPct: 7.5, // chance to skip a cooldown. Without this line: what is usual for your class. Changes the boss %, not the score
  maxedSymbols: false, // no +20% damage from maxed Sacred symbols. Without this line: on from 660 Sacred Force.
                       // Or name the bosses whose symbol you have maxed: ['seren', 'kalos']
});
```

What each buff gives and how long it lasts is in [`data/form.json`](data/form.json).

## How it works

This is the short version. [Every step in detail](DETAILS.md) has all tables and options.

**1. Stats to damage,** with the buffs of a boss fight added:

```
damage = K × stat ÷ 100 × attack × (1 + attack %) × (1 + damage % + boss damage %)
           × (1.35 + critical damage) × (1 − 3 × defence left)

stat   = 4 × main + secondary                 most classes
         4 × main + secondary + secondary 2   Shadower, Dual Blade, Cadena
         4 × (STR + DEX + LUK)                Xenon
         HP ÷ 3.5 from level and AP, 80% of that for the rest, + STR   Demon Avenger
```

`K` is one number per class. Every hit counts as critical.

**Ignore Defense** does not add up. Every source takes its % of the defence that is still left, so each line gives less the more you have. One more line of 30%:

| Stat window | Boss with 300% defence | Boss with 380% defence |
| --- | ---: | ---: |
| 90% → 93% | +4.4% damage | +5.8% |
| 96% → 97.2% | +1.6% | +2.1% |

**2. HEXA.** Each core has a share of the class's damage, and its level says how much of that share you have.

**3. Damage to score.** One curve for all classes. A boss with 380% defence gets a score of its own.

**4. Class.** `class number × 1.045`. The class number comes from GMS boss tests and Korean clears together. The 1.045 is the average gain from attack speed 8 to 10, because the lines come from Korean characters at 8. For Kanna that is 1.20 × 1.045 = 1.26. At Hard Lucid the [burst of the class](DETAILS.md#5-class-and-attack-speed) comes on top.

**5. Boss %.** `boss damage at your score × class × level × force ÷ boss damage at the line`.

## Where the numbers come from

| What | From |
| --- | --- |
| What a score is worth, and the 100% lines | Korean solo clears on [MapleBossLab](https://maplebosslab.com), and clears that players posted on the class boards of [Inven](https://www.inven.co.kr/board/maple/) |
| Stats, gear and HEXA levels of those characters, only used as medians and fits | **Data based on [NEXON Open API](https://openapi.nexon.com/)** |
| Class damage in GMS, bursts, Origin and Ascent, attack speed | [GMS Class Data Collection](https://docs.google.com/spreadsheets/d/1qjXsESUrbj9YlxdiSQw6-oD7nttqKuBYSQu2q-Ue3zM/) by **Drogon**, and everyone who ran the tests |
| Second opinion on class damage | [GMS Heroic Data Collection](https://docs.google.com/spreadsheets/d/1oNXH0_ffGNR3txWjvzcvTszTq7qS7zvfMvh80o4-Pc0/) by **Ereklo_Game**, and everyone who ran the tests |
| What each HEXA core is worth | results of NEXON's training room from the [NEXON Open API](https://openapi.nexon.com/game/maplestory/?id=55), 45 classes, and the game's battle analysis with every core at 30, posted by players of 24 classes on [Inven](https://www.inven.co.kr/board/maple/). [All posts](DETAILS.md#3-hexa-levels) |
| HEXA cores of Sia Astelle and Erel Light | their players' sheets: [Sia](https://docs.google.com/spreadsheets/d/1BDsJwMWZPjoNdV22_KSYxoLBQxcZ9Ls-WIXg5AzpO4E/), [Erel](https://docs.google.com/spreadsheets/d/1ZaHBpObiHw52asuVT6pHUNlkGIt_bm4nk1I2iUFAi7g/) |
| Boss HP and mechanics, skill texts | [MapleStory Wiki](https://maplestorywiki.net), [Orange Mushroom's Blog](https://orangemushroom.net), GMS and KMS patch notes |
| Boss level, defence and force, growth of some HEXA cores | masonym.dev |
| Damage formula, level and force tables | [Grandis Library](https://grandislibrary.com/content/stat-terms), [MapleStory Wiki](https://maplestory.fandom.com/wiki/Damage_Formula) |
| What buffs give and how long they last | the items' own texts in GMS v.270, read through [maplestory.io](https://maplestory.io), and GMS patch notes |
| The idea of a converted score, and its scale | [Maplescouter](https://maplescouter.com) |

**What we have from Maplescouter, and what not.** The scale is theirs: we fitted our curve on 304 scores that players posted with their clears, and those players read their score there. Nothing in here is taken from their tables, their page code or their results. The first version of this repo did use those, so we took it down.

Apart from the authors credited here no player is named in this repo, and no single character's stats are in it.

Is your work in here and you want it named, changed or taken out? [Open an issue](../../issues/new/choose) and it will be done.

Not associated with NEXON or with Maplescouter. MapleStory is a trademark of NEXON Co., Ltd.

Made with love for the MapleStory community.
