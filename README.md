# Lucid Ledger formula

A damage score and boss clear % for **all 54 MapleStory classes in GMS**, also the six that Korea does not have: Kanna, Hayato, Lynn, Mo Xuan, Sia Astelle and Erel Light.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/comparison-dark.svg">
  <img src="images/comparison-light.svg" alt="Clear % on Chaos Kalos for the six classes Korea does not have. Each class has a higher % when its own damage in GMS is counted. The numbers are in the table further down." width="760">
</picture>

One readable file, [`formula.mjs`](formula.mjs), with its numbers next to it and no packages. It is the calculation behind the Lucid Ledger website, which is not open yet.

- [What it adds for GMS](#what-it-adds-for-gms)
- [How exact is it?](#how-exact-is-it)
- [Use it](#use-it)
- [How it works](#how-it-works)
- [Where the numbers come from](#where-the-numbers-come-from)

## What it adds for GMS

The idea of one score for your whole character comes from [Maplescouter](https://maplescouter.com), the calculator most players use. The score here is on a scale like theirs, so 60,000 means about the same. The formula and the numbers are our own, see [where they come from](#where-the-numbers-come-from).

A score like that counts every class the same, and boss lines come from Korea. For GMS that leaves out two things:

1. **Class.** With the same score some classes deal more than others. In GMS boss tests Kanna deals 27% more than the median Korean class.
2. **Attack speed 10.** Korea stops at 8. In GMS you reach 10 with the Extreme Green Potion.

The same invented character as each of the six classes, with every HEXA core at 30. Left counted like the average Korean class, **right with what the class does in GMS**:

<!-- bosses -->

| Class | HEXA score | Class damage | Chaos Kalos | Extreme Seren | Hard First Adversary | Normal Limbo |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Kanna** | 90,940 | +33% | 96% → **128%** | 64% → **85%** | 56% → **74%** | 75% → **99%** |
| **Erel Light** | 90,009 | +25% | 94% → **117%** | 63% → **78%** | 54% → **68%** | 73% → **91%** |
| **Lynn (Awaken bug)** | 90,174 | +25% | 94% → **117%** | 63% → **78%** | 54% → **68%** | 73% → **91%** |
| **Hayato** | 92,152 | +23% | 100% → **123%** | 67% → **82%** | 58% → **71%** | 78% → **96%** |
| **Sia Astelle** | 89,938 | +21% | 93% → **113%** | 62% → **75%** | 54% → **65%** | 72% → **88%** |
| **Mo Xuan** | 90,078 | +18% | 94% → **110%** | 63% → **74%** | 54% → **64%** | 73% → **86%** |
| **Lynn** | 90,174 | +10% | 94% → **103%** | 63% → **69%** | 54% → **60%** | 73% → **80%** |

<!-- /bosses -->

- The class damage is from GMS boss tests, next to the median Korean class, with the gain from attack speed 10 on top. Those are real tests, but often with one tester per class.
- Lynn is there twice. With somebody else in the party a bug lets her use [[Focus] Awaken](https://maplestorywiki.net/w/(Focus)_Awaken) on herself at full strength. The formula counts her without it. Say `awakenBug: true` if you use it. One person tested it on bosses, and NEXON can fix it at any time.
- Kaling is left out on purpose. Her mechanics decide more than damage.

On the website it looks like this (a made-up Kanna, weaker than the one above):

![Boss page of a made-up Kanna on Lucid Ledger](images/kanna-bosses.png)

<details><summary>The 48 classes that Korea has</summary>

<!-- all -->

| Class | HEXA score | Class damage | Chaos Kalos |
| --- | ---: | ---: | ---: |
| Xenon | 84,357 | +23% | 96% |
| Khali | 88,619 | +20% | 108% |
| Shadower | 88,491 | +19% | 106% |
| Kain | 88,357 | +17% | 104% |
| Cadena | 84,533 | +16% | 92% |
| Mercedes | 88,644 | +16% | 104% |
| Thunder Breaker | 88,679 | +16% | 104% |
| Hero | 92,577 | +15% | 116% |
| Zero | 93,867 | +14% | 120% |
| Ark | 93,904 | +13% | 120% |
| Illium | 85,330 | +13% | 91% |
| Aran | 88,207 | +11% | 98% |
| Buccaneer | 90,650 | +9% | 104% |
| Night Lord | 92,724 | +9% | 111% |
| Hoyoung | 88,384 | +9% | 97% |
| Kinesis | 87,619 | +8% | 94% |
| Night Walker | 90,873 | +8% | 104% |
| Luminous | 92,039 | +8% | 108% |
| Demon Slayer | 94,874 | +7% | 117% |
| Adele | 89,687 | +7% | 99% |
| Battle Mage | 83,982 | +7% | 83% |
| Dark Knight | 92,603 | +5% | 107% |
| Corsair | 92,041 | +4% | 104% |
| Blaster | 92,408 | +4% | 106% |
| Angelic Buster | 93,484 | +4% | 109% |
| Lethe | 93,783 | +4% | 110% |
| Shade | 86,649 | +4% | 88% |
| Bow Master | 89,654 | +4% | 97% |
| Blaze Wizard | 90,255 | +4% | 98% |
| Wild Hunter | 82,913 | +4% | 78% |
| Cannoneer | 88,534 | +4% | 93% |
| Wind Archer | 83,625 | +3% | 79% |
| Demon Avenger | 26,419 | +3% | 5% |
| Kaiser | 88,406 | +3% | 92% |
| Phantom | 92,004 | +3% | 102% |
| Bishop | 88,909 | +3% | 93% |
| Marksman | 88,102 | +3% | 90% |
| Arch Mage (Fire, Poison) | 89,809 | +2% | 95% |
| Lara | 90,698 | +2% | 98% |
| Dawn Warrior | 88,676 | +2% | 91% |
| Ren | 94,740 | +0% | 109% |
| Arch Mage (Ice, Lightning) | 88,864 | +0% | 90% |
| Paladin | 91,644 | -1% | 97% |
| Dual Blade | 89,311 | -2% | 90% |
| Pathfinder | 91,069 | -3% | 94% |
| Evan | 85,190 | -4% | 78% |
| Mihile | 88,101 | -7% | 82% |
| Mechanic | 93,061 | -8% | 95% |

<!-- /all -->

The same stats for everybody, so classes that need other stats look worse than they are: Demon Avenger (HP) and Xenon (three stats). Blaster, Corsair and Lethe have no boss test and count as average.

</details>

## How exact is it?

Compared with real players who posted their Maplescouter score next to a boss clear. We looked up their gear and skills with NEXON's Open API and worked out the score with this formula:

| What | Half within | Nine in ten within |
| --- | ---: | ---: |
| Score from full stats, 107 Korean characters | 0.9% | 3.6% |
| Score from Combat Power and HEXA levels, 304 Korean clears, each left out of the numbers it was tested on | 1.1% | 3.3% |
| Score from Combat Power below 80 million, 56 characters | 2.5% | 12.5% |
| Class damage, next to a second group's dummy tests, 31 classes | 3.7% | 7.7% |

Five strong GMS characters whose players posted both their Combat Power and their Maplescouter score: from the Combat Power alone, with the HEXA levels we take as usual at that Combat Power (the posts do not name them), our score is −4.1% for [Lynn](https://www.youtube.com/watch?v=YpErqg_CY1w), −4.1% for [Kanna](https://www.youtube.com/watch?v=ACsrHzDBPhY), −5.5% for [Night Lord](https://www.youtube.com/watch?v=0XL4IcvNjFk), −0.7% for [Adele](https://www.youtube.com/watch?v=MdpYPltYsvI) and −0.4% for [Khali](https://www.youtube.com/watch?v=SVDr5l4M22E). Lower is what we expect, because we take 11% damage off for GMS and Maplescouter counts everybody with Korean skills. Without that step the five are at +0.7, −0.9, −1.5, +2.3 and +4.8%.

Part of the difference is not the formula: gear changes between the clear and the day NEXON saves the character. That is why 22 clears of Hard Kaling are left out here and in the fit. Their scores are all near 100,000, but the saved characters have up to 2.6 times the Combat Power that goes with it. No other boss shows that.

**A boss % is further off than a score.** Damage grows faster than the score: 1% of score is about 2.5% of damage below 80,000, 3% at 100,000 and 4% at 120,000.

**Boss lines.** 25 of the 47 lines come from clears made since June 2026, five from older clears together with HP, the other 17 from HP. Of the 25, eight rest on dozens of clears each. Twelve rest on one to three posted clears, so we take the middle of those, of what the boss's HP and other difficulties say, and of older clears where there are any: a single posted clear was 2.0% off on bosses where we can check it, no better than the others. For 24 of the 25 the clears and the line from HP and the boss's other difficulties are within about 2% of each other for half of them, and 8% apart at worst (Easy First Adversary). Hard Lucid is left out of that test: the 45 seconds of her third phase decide that fight, not her HP. For a boss without any clear HP is weaker, 4.6% off. Older clears help there: on eleven lines, with the whole boss hidden, the mix was 3.3% off and HP alone 5.6%, and part of that is that one posted clear is about 2% off itself (see [DETAILS](DETAILS.md)). The least certain lines are those of the weekly bosses with neither, such as Hard Damien, Hard Lotus and Chaos Gloom.

<details><summary>All lines: the score that just clears the boss alone in its time limit</summary>

<!-- lines -->

| Boss | Line | From |
| --- | ---: | --- |
| Normal Lotus | 3,230 | HP and mechanics |
| Hard Lotus | 12,040 | HP and mechanics |
| Extreme Lotus | 64,860 | solo clears with times |
| Normal Guardian Angel Slime | 6,010 | HP and mechanics |
| Chaos Guardian Angel Slime | 21,810 | older solo clears and HP |
| Normal Damien | 2,870 | HP and mechanics |
| Hard Damien | 12,360 | HP and mechanics |
| Easy Lucid | 6,400 | HP and mechanics |
| Normal Lucid | 8,700 | HP and mechanics |
| Hard Lucid | 21,320 | solo clears players posted |
| Easy Will | 7,280 | HP and mechanics |
| Normal Will | 8,700 | HP and mechanics |
| Hard Will | 17,380 | older solo clears and HP |
| Normal Gloom | 9,640 | HP and mechanics |
| Chaos Gloom | 19,260 | HP and mechanics |
| Normal Darknell | 8,740 | HP and mechanics |
| Hard Darknell | 18,910 | older solo clears and HP |
| Normal Verus Hilla | 15,350 | HP and mechanics |
| Hard Verus Hilla | 20,600 | older solo clears and HP |
| Hard Black Mage | 25,890 | solo clears players posted |
| Extreme Black Mage | 96,430 | solo clears players posted |
| Normal Seren | 26,540 | posted solo clears and HP |
| Hard Seren | 37,310 | solo clears with times |
| Extreme Seren | 105,400 | solo clears with times |
| Easy Kalos | 31,080 | posted solo clears and HP |
| Normal Kalos | 50,040 | posted solo clears and HP |
| Chaos Kalos | 91,600 | solo clears with times |
| Extreme Kalos | 135,510 | HP and mechanics |
| Easy First Adversary | 35,110 | posted solo clears and HP |
| Normal First Adversary | 54,300 | posted solo clears and HP |
| Hard First Adversary | 108,710 | solo clears with times |
| Extreme First Adversary | 141,820 | HP and mechanics |
| Easy Kaling | 39,650 | posted solo clears and HP |
| Normal Kaling | 72,210 | posted solo clears and HP |
| Hard Kaling | 106,200 | the weakest solo clears |
| Extreme Kaling (party) | 98,970 | HP and mechanics |
| Easy Bellona | 43,740 | posted solo clears and HP |
| Normal Bellona | 85,760 | the weakest solo clears |
| Hard Bellona | 124,090 | the weakest solo clears |
| Normal Malefic Star | 71,320 | posted solo clears and HP |
| Hard Malefic Star | 117,320 | posted solo clears and HP |
| Normal Limbo | 99,680 | posted solo clears and HP |
| Hard Limbo | 119,850 | posted solo clears and HP |
| Normal Baldrix | 107,700 | older solo clears and HP |
| Hard Baldrix | 132,400 | solo clears players posted |
| Normal Jupiter | 111,090 | solo clears players posted |
| Hard Jupiter (party) | 124,800 | HP and mechanics |

<!-- /lines -->

</details>

Please keep in mind:

- **The % is about damage only.** 100% means enough damage in the time limit when you play well. It does not know mechanics, deaths or time spent dodging.
- **The scale is not independent.** The scores behind the clears are the ones that players saw on Maplescouter, and many try a boss once it shows them 100%. So a very good player can clear with less than our line.
- **Two bosses have a party's line** (`party` in the result): Extreme Kaling and Hard Jupiter. 100% there means that a full party of players like you has enough damage.
- **In GMS, plan on 110 to 130%.** We checked 12 GMS solo clears of 11 classes whose players posted their score. 11 of them have 100% or more by our count, as they should. The six that took nearly the whole time, or were called the minimum, have 116% in the middle ([the list](DETAILS.md#5-class-and-attack-speed)). All are from before the bosses changed on 11 November 2026, so newer ones help a lot: [send a clear](../../issues/new/choose). A class, a boss, your Combat Power and a time are enough.
- **The same stats count 11% less here than in Korea.** This is the least certain number for GMS, and our first reason for it did not hold up: it came from a comparison that had left out the damage from Sacred Force. What we have now points both ways. Korea's patch of September 2026, which GMS does not have yet, gave [the average class only about 1%](https://www.inven.co.kr/board/maple/5974/7162098) on a dummy. But the GMS solo clears that took nearly the whole time point to about 20% less, with everything that happens in a real fight. 11% lies in between, so a GMS boss % can be 10% off either way. New GMS clears will settle it.
- **Hard Lucid depends on your burst.** Her line comes from three classes that agree. A Bow Master did it with 18,800, 12% less, because her last phase is one burst of 45 seconds.
- **Hard Black Mage, Bellona, Baldrix and Mayrin** are the least certain lines. Their HP is a community estimate or changed not long ago. Hard Black Mage rests on three posted solo clears that nobody called the minimum, so he may need less. For Gloom and the Guardian Angel Slime we had to guess how much of the damage falls into the moments when they take more. That can move their lines by about 5% either way. The two classes whose older clears are in the Slime's line are 7% apart.
- **What each HEXA core is worth is measured for 21 classes,** by one or two players each on a training dummy. The other classes get the average of those, with their own Origin and Ascent. Sia Astelle and Erel Light have one test each.
- Scores above about 145,000 are beyond every clear we have.
- **Low scores rest on few clears.** Of the 304 clears behind the curve 19 are below 60,000 and 2 below 45,000. Down there it follows dummy tests. A line near 10,000 that rests on HP moves by about 5% when we draw the players again, on top of the error of HP itself.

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
  heroic: true,        // Reboot / Heroic final damage
  classDamagePct: 20,  // your own number for the class instead of the tested one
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

**4. Class.** `class in GMS boss tests × 1.045`. The 1.045 is the average gain from attack speed 8 to 10, because the lines come from Korean characters at 8. For Kanna that is 1.27 × 1.045 = 1.33.

**5. Boss %.** `boss damage at your score × class × level × force ÷ boss damage at the line`.

## Where the numbers come from

| What | From |
| --- | --- |
| What a score is worth, and the 100% lines | Korean solo clears with times on [MapleBossLab](https://maplebosslab.com), and clears that players posted |
| Stats, gear and HEXA levels of those characters, only used as medians and fits | **Data based on [NEXON Open API](https://openapi.nexon.com/)** |
| Class damage in GMS, bursts, Origin and Ascent, attack speed | [GMS Class Data Collection](https://docs.google.com/spreadsheets/d/1qjXsESUrbj9YlxdiSQw6-oD7nttqKuBYSQu2q-Ue3zM/) by **Drogon**, and everyone who ran the tests |
| Second opinion on class damage | [GMS Heroic Data Collection](https://docs.google.com/spreadsheets/d/1oNXH0_ffGNR3txWjvzcvTszTq7qS7zvfMvh80o4-Pc0/) by **Ereklo_Game**, and everyone who ran the tests |
| What each HEXA core is worth | the game's battle analysis with every core at 30, posted by players of 21 classes on [Inven](https://www.inven.co.kr/board/maple/). [All posts](DETAILS.md#3-hexa-levels) |
| HEXA cores of Sia Astelle and Erel Light | their players' sheets: [Sia](https://docs.google.com/spreadsheets/d/1BDsJwMWZPjoNdV22_KSYxoLBQxcZ9Ls-WIXg5AzpO4E/), [Erel](https://docs.google.com/spreadsheets/d/1ZaHBpObiHw52asuVT6pHUNlkGIt_bm4nk1I2iUFAi7g/) |
| Boss HP and mechanics, skill texts | [MapleStory Wiki](https://maplestorywiki.net), [Orange Mushroom's Blog](https://orangemushroom.net), GMS and KMS patch notes |
| Boss level, defence and force, growth of the HEXA cores | masonym.dev |
| Damage formula, level and force tables | [Grandis Library](https://grandislibrary.com/content/stat-terms), [MapleStory Wiki](https://maplestory.fandom.com/wiki/Damage_Formula) |
| What buffs give and how long they last | the items' own texts in GMS v.270, read through [maplestory.io](https://maplestory.io), and GMS patch notes |
| The idea of a converted score, and its scale | [Maplescouter](https://maplescouter.com) |

**What we have from Maplescouter, and what not.** The scale is theirs: we fitted our curve on 304 scores that players posted with their clears, and those players read their score there. Nothing in here is taken from their tables, their page code or their results. The first version of this repo did use those, so we took it down.

Apart from the authors credited here no player is named in this repo, and no single character's stats are in it.

Is your work in here and you want it named, changed or taken out? [Open an issue](../../issues/new/choose) and it will be done.

Not associated with NEXON or with Maplescouter. MapleStory is a trademark of NEXON Co., Ltd.

Made with love for the MapleStory community.
