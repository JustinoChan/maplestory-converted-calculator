# MapleStory Converted Calculator

A damage score and boss clear % for **all 54 MapleStory classes in GMS**, also the six that Korea does not have: Kanna, Hayato, Lynn, Mo Xuan, Sia Astelle and Erel Light.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/comparison-dark.svg">
  <img src="images/comparison-light.svg" alt="Clear % on Chaos Kalos for the six classes Korea does not have. Each class has a higher % when its own damage in GMS is counted. The numbers are in the table further down." width="760">
</picture>

> **Our clear data is still small, so take every % as an estimate.** The score rests on 304 solo clears, all from Korea. Of the 47 boss lines 8 rest on dozens of clears each, 17 on a few posted ones, 5 on older clears, and 17 on HP and mechanics alone. From GMS we have nine solo clears with a posted score, all from before the bosses changed on 11 November 2026, and one newer one with only a Combat Power. [Send us yours](../../issues/new/choose), a failed run with the HP that was left helps too.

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

1. **Class.** With the same score some classes deal more than others. In GMS boss tests Kanna deals 27% more than the median Korean class.
2. **Attack speed 10.** Korea stops at 8. In GMS you reach 10 with the Extreme Green Potion.

The same invented character as each of the six classes, with every HEXA core at 30. Left counted like the average Korean class, **right with what the class does in GMS**:

<!-- bosses -->

| Class | HEXA score | Class damage | Chaos Kalos | Extreme Seren | Hard First Adversary | Normal Limbo |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Kanna** | 94,285 | +33% | 107% → **142%** | 72% → **95%** | 62% → **82%** | 83% → **110%** |
| **Erel Light** | 93,359 | +25% | 104% → **130%** | 69% → **87%** | 60% → **76%** | 81% → **101%** |
| **Lynn (Awaken bug)** | 93,524 | +25% | 105% → **130%** | 70% → **87%** | 61% → **75%** | 81% → **101%** |
| **Hayato** | 95,489 | +23% | 111% → **137%** | 74% → **92%** | 64% → **79%** | 86% → **106%** |
| **Sia Astelle** | 93,290 | +21% | 104% → **125%** | 69% → **84%** | 60% → **73%** | 80% → **97%** |
| **Mo Xuan** | 93,429 | +18% | 104% → **123%** | 70% → **82%** | 60% → **71%** | 81% → **95%** |
| **Lynn** | 93,524 | +10% | 105% → **115%** | 70% → **76%** | 61% → **66%** | 81% → **89%** |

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
| Xenon | 87,760 | +23% | 107% |
| Khali | 91,952 | +20% | 120% |
| Shadower | 91,847 | +19% | 118% |
| Kain | 91,651 | +17% | 115% |
| Cadena | 87,940 | +16% | 102% |
| Mercedes | 92,005 | +16% | 116% |
| Thunder Breaker | 92,009 | +16% | 115% |
| Hero | 95,965 | +15% | 130% |
| Zero | 97,284 | +14% | 134% |
| Ark | 97,217 | +13% | 133% |
| Illium | 88,660 | +13% | 101% |
| Aran | 91,533 | +11% | 109% |
| Buccaneer | 93,986 | +9% | 116% |
| Night Lord | 96,052 | +9% | 123% |
| Hoyoung | 91,740 | +9% | 107% |
| Kinesis | 90,948 | +8% | 105% |
| Night Walker | 94,222 | +8% | 116% |
| Luminous | 95,381 | +8% | 120% |
| Demon Slayer | 98,205 | +7% | 130% |
| Adele | 93,012 | +7% | 110% |
| Battle Mage | 87,383 | +7% | 92% |
| Dark Knight | 95,977 | +5% | 119% |
| Corsair | 95,362 | +4% | 116% |
| Blaster | 95,745 | +4% | 117% |
| Angelic Buster | 96,798 | +4% | 121% |
| Lethe | 97,093 | +4% | 122% |
| Shade | 90,009 | +4% | 98% |
| Bow Master | 93,154 | +4% | 108% |
| Blaze Wizard | 93,458 | +4% | 109% |
| Wild Hunter | 86,324 | +4% | 87% |
| Cannoneer | 91,885 | +4% | 103% |
| Wind Archer | 87,035 | +3% | 88% |
| Demon Avenger | 28,311 | +3% | 6% |
| Kaiser | 91,751 | +3% | 102% |
| Phantom | 95,332 | +3% | 114% |
| Bishop | 92,198 | +3% | 103% |
| Marksman | 91,541 | +3% | 101% |
| Arch Mage (Fire, Poison) | 93,140 | +2% | 106% |
| Lara | 94,075 | +2% | 109% |
| Dawn Warrior | 92,124 | +2% | 102% |
| Ren | 98,050 | +0% | 121% |
| Arch Mage (Ice, Lightning) | 92,286 | +0% | 100% |
| Paladin | 94,991 | -1% | 108% |
| Dual Blade | 92,702 | -2% | 100% |
| Pathfinder | 94,405 | -3% | 105% |
| Evan | 88,571 | -4% | 86% |
| Mihile | 91,411 | -7% | 91% |
| Mechanic | 96,415 | -8% | 105% |

<!-- /all -->

The same stats for everybody, so classes that need other stats look worse than they are: Demon Avenger (HP) and Xenon (three stats). Blaster, Corsair and Lethe have no boss test and count as average.

</details>

## What Korean data does not show

Our curve, the usual stats and the boss lines come from Korean characters. Some of what you have in GMS does not exist there:

- **Familiars.** [Korea has none, and neither has MapleSEA](https://maplestorywiki.net/w/Familiars). In GMS their lines give Boss Damage, Ignore Defense and more.
- **Heroic worlds.** Korea closed its last ones in 2024. [In a Heroic world](https://maplestorywiki.net/w/Reboot_World) you have no Bonus Potential and no trading. Instead a passive gives you final damage by level, 45% from level 250.

So two characters with the same Combat Power can have quite different stats in GMS and in Korea. What that means for you:

- **Type your full stats if you can.** From Combat Power alone the formula has to assume the stats that a Korean character has with it.
- **Set `heroic: true` for a Heroic character** (on the website it is the Reboot / Heroic button). The stat window leaves that final damage out, so without it a level 250+ character with typed stats loses 45% damage.
- **With Combat Power alone it is not added again,** because the game already counts it there. Seven Heroic characters whose players posted a score and a Combat Power [show this](DETAILS.md#from-combat-power-alone).

## How exact is it?

Compared with real players who posted their Maplescouter score next to a boss clear. We looked up their gear and skills with NEXON's Open API and worked out the score with this formula:

| What | Half within | Nine in ten within |
| --- | ---: | ---: |
| Score from full stats, 107 Korean characters | 0.8% | 3.7% |
| Score from Combat Power and HEXA levels, 304 Korean clears, each left out of the numbers it was tested on | 1.1% | 3.2% |
| Score from Combat Power below 80 million, 56 characters | 2.4% | 12.2% |
| Class damage, next to a second group's dummy tests, 31 classes | 3.7% | 7.7% |

Five strong GMS characters whose players posted both their Combat Power and their Maplescouter score: from the Combat Power alone, with the HEXA levels we take as usual at that Combat Power (the posts do not name them), our score is −0.2% for [Lynn](https://www.youtube.com/watch?v=YpErqg_CY1w), −1.4% for [Kanna](https://www.youtube.com/watch?v=ACsrHzDBPhY), −2.2% for [Night Lord](https://www.youtube.com/watch?v=0XL4IcvNjFk), +1.8% for [Adele](https://www.youtube.com/watch?v=MdpYPltYsvI) and +3.8% for [Khali](https://www.youtube.com/watch?v=SVDr5l4M22E). Part of that is the 2% less damage that we count for GMS, about 0.6% of score, because Maplescouter counts everybody with Korean skills.

Part of the difference is not the formula: gear changes between the clear and the day NEXON saves the character. That is why 22 clears of Hard Kaling are left out here and in the fit. Their scores are all near 100,000, but the saved characters have up to 2.6 times the Combat Power that goes with it. No other boss shows that.

**A boss % is further off than a score.** Damage grows faster than the score: 1% of score is about 2.5% of damage below 80,000, 3% at 100,000 and 4% at 120,000.

**Boss lines.** 25 of the 47 lines come from clears made since June 2026, five from older clears together with HP, the other 17 from HP. Of the 25, eight rest on dozens of clears each. Twelve rest on one to three posted clears, so we take the middle of those, of what the boss's HP and other difficulties say, and of older clears where there are any: a single posted clear was 2.0% off on bosses where we can check it, no better than the others. For 24 of the 25 the clears and the line from HP and the boss's other difficulties are within about 2% of each other for half of them, and 8% apart at worst (Easy First Adversary). Hard Lucid is left out of that test: the 45 seconds of her third phase decide that fight, not her HP. For a boss without any clear HP is weaker, 4.6% off. Older clears help there: on eleven lines, with the whole boss hidden, the mix was 3.2% off and HP alone 5.3%, and part of that is that one posted clear is about 2% off itself (see [DETAILS](DETAILS.md)). The least certain lines are those of the weekly bosses with neither, such as Hard Damien, Hard Lotus and Chaos Gloom.

<details><summary>All lines: the score that just clears the boss alone in its time limit</summary>

<!-- lines -->

| Boss | Line | From |
| --- | ---: | --- |
| Normal Lotus | 3,410 | HP and mechanics |
| Hard Lotus | 12,410 | HP and mechanics |
| Extreme Lotus | 64,840 | solo clears with times |
| Normal Guardian Angel Slime | 6,190 | HP and mechanics |
| Chaos Guardian Angel Slime | 21,930 | older solo clears and HP |
| Normal Damien | 3,040 | HP and mechanics |
| Hard Damien | 12,730 | HP and mechanics |
| Easy Lucid | 6,660 | HP and mechanics |
| Normal Lucid | 9,020 | HP and mechanics |
| Hard Lucid | 21,320 | solo clears players posted |
| Easy Will | 7,440 | HP and mechanics |
| Normal Will | 8,860 | HP and mechanics |
| Hard Will | 17,490 | older solo clears and HP |
| Normal Gloom | 9,970 | HP and mechanics |
| Chaos Gloom | 19,670 | HP and mechanics |
| Normal Darknell | 8,910 | HP and mechanics |
| Hard Darknell | 19,020 | older solo clears and HP |
| Normal Verus Hilla | 15,520 | HP and mechanics |
| Hard Verus Hilla | 20,700 | older solo clears and HP |
| Hard Black Mage | 25,890 | solo clears players posted |
| Extreme Black Mage | 96,430 | solo clears players posted |
| Normal Seren | 26,800 | posted solo clears and HP |
| Hard Seren | 37,750 | solo clears with times |
| Extreme Seren | 105,400 | solo clears with times |
| Easy Kalos | 31,220 | posted solo clears and HP |
| Normal Kalos | 50,060 | posted solo clears and HP |
| Chaos Kalos | 91,600 | solo clears with times |
| Extreme Kalos | 135,030 | HP and mechanics |
| Easy First Adversary | 35,250 | posted solo clears and HP |
| Normal First Adversary | 54,310 | posted solo clears and HP |
| Hard First Adversary | 108,710 | solo clears with times |
| Extreme First Adversary | 141,420 | HP and mechanics |
| Easy Kaling | 39,830 | posted solo clears and HP |
| Normal Kaling | 72,140 | posted solo clears and HP |
| Hard Kaling | 106,210 | the weakest solo clears |
| Extreme Kaling (party) | 98,600 | HP and mechanics |
| Easy Bellona | 43,960 | posted solo clears and HP |
| Normal Bellona | 85,760 | the weakest solo clears |
| Hard Bellona | 124,090 | the weakest solo clears |
| Normal Malefic Star | 71,360 | posted solo clears and HP |
| Hard Malefic Star | 117,250 | posted solo clears and HP |
| Normal Limbo | 99,690 | posted solo clears and HP |
| Hard Limbo | 119,870 | posted solo clears and HP |
| Normal Baldrix | 107,700 | older solo clears and HP |
| Hard Baldrix | 132,400 | solo clears players posted |
| Normal Jupiter | 111,090 | solo clears players posted |
| Hard Jupiter (party) | 124,820 | HP and mechanics |

<!-- /lines -->

</details>

Please keep in mind:

- **The % is about damage only.** 100% means enough damage in the time limit when you play well. It does not know mechanics, deaths or time spent dodging.
- **The scale is not independent.** The scores behind the clears are the ones that players saw on Maplescouter, and many try a boss once it shows them 100%. So a very good player can clear with less than our line.
- **Two bosses have a party's line** (`party` in the result): Extreme Kaling and Hard Jupiter. 100% there means that a full party of players like you has enough damage.
- **In GMS, plan on 120 to 150%.** 100% is a run without a mistake. We checked nine GMS solo clears of eight classes whose players posted their score. All have more than 100% by our count, as they should: 114 to 252%, 142% in the middle ([the list](DETAILS.md#5-class-and-attack-speed)). So nobody has shown us a clear near our 100% in GMS yet. Those nine are from before the bosses changed on 11 November 2026. The closest one since then is [a Kanna at Hard Bellona](https://www.youtube.com/watch?v=F_XDoGdvGu4) with one second left and 1.0 billion Combat Power in a Heroic world: 137% if all her cores are at 30, and 103% if Kanna counted like the average class. Two older minimum clears of a Battle Mage, also with only a Combat Power, come out at [146 to 170%](DETAILS.md#5-class-and-attack-speed). So few runs cannot say how much of that is the class number and how much the player, so newer ones help a lot: [send a clear](../../issues/new/choose). A class, a boss, your Combat Power and a time are enough.
- **The same stats count 2% less here than in Korea.** It was 11% up to version 2.4.0, and that was too much. Two things say so now. Korea's patch of September 2026, which GMS does not have yet, gave [the average class only about 1%](https://www.inven.co.kr/board/maple/5974/7162098) on a dummy. And six classes have solo clears of the same boss from the same months in GMS and in Korea: the same score did 2% less in GMS in the middle, with its attack speed taken out ([the pairs](DETAILS.md#5-class-and-attack-speed)). Five of the six are between 4% less and 2% more. The Paladin is 41% less, which may be the player. The old number came from counting clears of 2024 forward by a rate that we had only measured on newer ones.
- **Hard Lucid depends on your burst.** Her line comes from three classes that agree. A Bow Master did it with 18,800, 12% less, because her last phase is one burst of 45 seconds.
- **Kaling and Mayrin have a lot of luck in them.** What they do in a run decides more than a few % of damage. Take their % with care. Mayrin, the boss of the Challenger worlds, is only on the website.
- **Kanna has luck in her too.** Her Shikigami give each other free skills by chance. Her class number is the average of whole test runs, and over a long fight the luck [evens out](DETAILS.md#5-class-and-attack-speed). One burst can be far stronger or weaker, so take her % at Hard Lucid with care.
- **Hard Black Mage, Bellona and Baldrix** are the least certain lines. Their HP is a community estimate or changed not long ago. Hard Black Mage rests on three posted solo clears that nobody called the minimum, so he may need less. For Gloom and the Guardian Angel Slime we had to guess how much of the damage falls into the moments when they take more. That can move their lines by about 5% either way. The two classes whose older clears are in the Slime's line are 7% apart.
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
  heroic: true,        // Reboot / Heroic final damage. Added to stats, Combat Power has it already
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
