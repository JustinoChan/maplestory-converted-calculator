# MapleStory Converted Calculator

A damage score and boss clear % for **all 54 MapleStory classes in GMS**, also the six that Korea does not have: Kanna, Hayato, Lynn, Mo Xuan, Sia Astelle and Erel Light.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/comparison-dark.svg">
  <img src="images/comparison-light.svg" alt="Clear % on Chaos Kalos for the six classes Korea does not have. Each class has a higher % when its own damage in GMS is counted. The numbers are in the table further down." width="760">
</picture>

> **Our clear data is still small, so take every % as an estimate.** The score rests on 304 solo clears, the boss lines and class numbers on about 1,050, all from Korea. Of the 47 boss lines 10 rest on 25 or more solo clears each, 14 on five to 19, 6 on one to four together with older clears or HP, 4 on older clears together with HP, and 13 on HP and mechanics alone. From GMS we have 44 solo clears with a posted score, all from before the bosses changed on 11 November 2026, and one newer one with only a Combat Power. They check our numbers, but no number rests on them. [Send us yours](../../issues/new/choose). A failed run with the HP that was left helps too: 16 Korean ones with 5% or less are in the boss lines.

One readable file, [`formula.mjs`](formula.mjs), with its numbers next to it and no packages. It is the calculation behind the Lucid Ledger website.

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
2. **Attack speed.** Korea stops at 8. In GMS most classes reach 10 in their usual setup with the Extreme Green Potion, ten classes reach 9 and Evan 8 ([list](DETAILS.md#5-class-and-attack-speed)).

The same invented character as each of the six classes, with every HEXA core at 30. Left counted like the average Korean class, **right with what the class does in GMS**:

<!-- bosses -->

| Class | HEXA score | Class damage | Chaos Kalos | Extreme Seren | Hard First Adversary | Normal Limbo |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Lynn (Awaken bug)** | 93,160 | +26% | 100% → **126%** | 68% → **85%** | 60% → **75%** | 81% → **101%** |
| **Kanna** | 93,924 | +25% | 102% → **128%** | 69% → **87%** | 61% → **77%** | 83% → **103%** |
| **Erel Light** | 92,995 | +22% | 100% → **122%** | 67% → **83%** | 60% → **73%** | 80% → **98%** |
| **Hayato** | 95,135 | +20% | 106% → **128%** | 72% → **86%** | 64% → **76%** | 86% → **103%** |
| **Sia Astelle** | 92,925 | +19% | 99% → **118%** | 67% → **80%** | 59% → **71%** | 80% → **95%** |
| **Mo Xuan** | 93,064 | +18% | 100% → **118%** | 68% → **80%** | 60% → **70%** | 80% → **95%** |
| **Lynn** | 93,160 | +10% | 100% → **110%** | 68% → **75%** | 60% → **66%** | 81% → **89%** |

<!-- /bosses -->

- The class damage of these six is from GMS boss tests, next to the average Korean class, with the gain from its usual attack speed on top. Those are real tests, but often with one tester per class. The other 48 classes also have [the clears that Korean players posted](DETAILS.md#5-class-and-attack-speed).
- Lynn is there twice. With somebody else in the party a bug lets her use [[Focus] Awaken](https://maplestorywiki.net/w/(Focus)_Awaken) on herself at full strength. The formula counts her without it. Say `awakenBug: true` if you use it. One person tested it on bosses, and NEXON can fix it at any time.
- Kaling is left out on purpose. Her mechanics decide more than damage.

On the website it looks like this (a made-up Kanna, weaker than the one above):

![Boss page of a made-up Kanna on Lucid Ledger](images/kanna-bosses.png)

<details><summary>The 48 classes that Korea has</summary>

<!-- all -->

| Class | HEXA score | Class damage | Chaos Kalos |
| --- | ---: | ---: | ---: |
| Cadena | 87,810 | +15% | 97% |
| Ark | 95,826 | +14% | 124% |
| Xenon | 87,791 | +14% | 96% |
| Khali | 91,139 | +13% | 106% |
| Mercedes | 91,942 | +12% | 108% |
| Kain | 90,872 | +11% | 104% |
| Thunder Breaker | 91,954 | +10% | 106% |
| Zero | 96,315 | +10% | 121% |
| Illium | 87,776 | +9% | 93% |
| Aran | 91,229 | +9% | 103% |
| Hero | 95,078 | +8% | 115% |
| Blaster | 95,491 | +8% | 116% |
| Shadower | 91,629 | +8% | 103% |
| Shade | 89,460 | +7% | 96% |
| Demon Avenger | 28,873 | +7% | 6% |
| Buccaneer | 93,561 | +7% | 108% |
| Kinesis | 90,178 | +6% | 97% |
| Night Walker | 94,051 | +6% | 109% |
| Adele | 92,684 | +5% | 103% |
| Demon Slayer | 98,027 | +5% | 121% |
| Angelic Buster | 96,717 | +4% | 116% |
| Arch Mage (Fire, Poison) | 93,009 | +4% | 104% |
| Night Lord | 95,900 | +4% | 113% |
| Luminous | 95,417 | +4% | 111% |
| Bow Master | 92,444 | +3% | 101% |
| Corsair | 94,753 | +3% | 108% |
| Wind Archer | 86,395 | +3% | 84% |
| Battle Mage | 87,235 | +3% | 86% |
| Lara | 93,897 | +3% | 105% |
| Lethe | 96,332 | +3% | 113% |
| Arch Mage (Ice, Lightning) | 92,072 | +2% | 99% |
| Marksman | 91,027 | +2% | 96% |
| Dawn Warrior | 91,998 | +2% | 98% |
| Cannoneer | 91,455 | +1% | 96% |
| Blaze Wizard | 93,694 | +1% | 103% |
| Dark Knight | 95,650 | +1% | 109% |
| Hoyoung | 91,712 | +1% | 97% |
| Ren | 98,064 | +1% | 117% |
| Bishop | 92,449 | +1% | 99% |
| Wild Hunter | 85,999 | +1% | 81% |
| Kaiser | 91,511 | +0% | 95% |
| Phantom | 95,223 | +0% | 106% |
| Dual Blade | 92,395 | -1% | 97% |
| Mihile | 91,536 | -1% | 94% |
| Evan | 88,297 | -1% | 85% |
| Paladin | 94,755 | -1% | 104% |
| Pathfinder | 93,882 | -2% | 100% |
| Mechanic | 96,120 | -10% | 99% |

<!-- /all -->

The same stats for everybody, so classes that need other stats look worse than they are: Demon Avenger (HP) and Xenon (three stats). Blaster, Corsair and Lethe have no boss test, so they rest on clears alone.

</details>

## What Korean data does not show

Our curve, the usual stats and the boss lines come from Korean characters. Some of what you have in GMS does not exist there:

- **Familiars.** [Korea has none, and neither has MapleSEA](https://maplestorywiki.net/w/Familiars). In GMS their lines give Boss Damage, Ignore Defense and more.
- **Heroic worlds.** Korea closed its last ones in 2024. [In a Heroic world](https://maplestorywiki.net/w/Reboot_World) you have no Bonus Potential and no trading. Instead a passive gives you final damage by level, 45% from level 250.

So two characters with the same Combat Power can have quite different stats in GMS and in Korea. What that means for you:

- **Type your full stats if you can.** From Combat Power alone the formula has to assume the stats that a Korean character has with it. Read them with your boss familiars summoned and your buffs off: [a familiar's lines only work while it is out](https://maplestorywiki.net/w/Familiars).
- **Set `heroic: true` for a Heroic character** (on the website it is the Reboot / Heroic button). The stat window leaves that final damage out, so without it a level 250+ character with typed stats misses 45% final damage.
- **With Combat Power alone it is not added again,** because the game already counts it there. Seven Heroic characters whose players posted a score and a Combat Power [show this](DETAILS.md#from-combat-power-alone).

## How exact is it?

Compared with real players who posted their Maplescouter score next to a boss clear. We looked up their gear and skills with NEXON's Open API and worked out the score with this formula:

| What | Half within | Nine in ten within |
| --- | ---: | ---: |
| Score from full stats, 107 Korean characters | 0.8% | 3.5% |
| Score from Combat Power and HEXA levels, 304 Korean clears, each left out of the numbers it was tested on | 1.0% | 3.3% |
| Score from Combat Power below 80 million, 55 characters | 2.5% | 10.6% |
| The same with their own Ignore Defense | 2.9% | 6.4% |
| Damage a solo clear needed, by the class and the boss, 916 clears left out one tenth at a time | 3.6% | 10% |
| The same for the 78 newest clears of 2.28.0, worked out before the numbers had seen them | 3.2% | 10% |

Five strong GMS characters whose players posted both their Combat Power and their Maplescouter score: from the Combat Power alone, with the HEXA levels we take as usual at that Combat Power (the posts do not name them), our score was, in 2.28.0, −0.7% for [Lynn](https://www.youtube.com/watch?v=YpErqg_CY1w), −1.2% for [Kanna](https://www.youtube.com/watch?v=ACsrHzDBPhY), −3.7% for [Night Lord](https://www.youtube.com/watch?v=0XL4IcvNjFk), who plays in a Heroic world, +2.0% for [Adele](https://www.youtube.com/watch?v=MdpYPltYsvI) and +1.7% for [Khali](https://www.youtube.com/watch?v=SVDr5l4M22E). Part of that is the 2% less damage that we count for GMS, about 0.6% of score, because Maplescouter counts everybody with Korean skills. Since then such scores moved by less than half a percent.

On 28 December 2026 we tried it on 14 more characters from other regions, again with the usual HEXA levels: from Japan [Shade](https://www.youtube.com/watch?v=QJPc7yw_Jig), [Shade](https://www.youtube.com/watch?v=u_cBm0Szh-E), [Dual Blade](https://www.youtube.com/watch?v=W90OBn4Qu_k), [Dawn Warrior](https://www.youtube.com/watch?v=2cRrIlfYcbQ), [Dawn Warrior](https://www.youtube.com/watch?v=J3sa6g5ZexA); from Taiwan [Kanna](https://www.youtube.com/watch?v=9fuUqnjd4so); from SEA [Ark](https://www.youtube.com/watch?v=lw13MaRicAs) and [Hayato](https://www.youtube.com/watch?v=fWhoXZnf16o); from GMS one Ren at [25](https://www.youtube.com/watch?v=F6Q9-MvvST4), [36](https://www.youtube.com/watch?v=rikCcfc_pkA) and [99](https://www.youtube.com/watch?v=jd9hbIA0lrQ) million, [another Ren](https://www.youtube.com/watch?v=AO8pu6TuKBM) and two Lethes. Twelve are within 4.9%, +0.5% on average. The other two are Lethes of a Challenger World. [One video](https://www.youtube.com/watch?v=OSm9dUjz8ew) names two Combat Powers, 94.7 million without rented gear and 140.2 million with it, and does not say which one the score belongs to: we read 1% below it with the first and 18% above it with the second. [The other](https://www.youtube.com/watch?v=_k3rwbvR-7I), at 146 million, reads 11% too high, and we do not know why. Your own HEXA levels and Ignore Defense make such an estimate safer than the usual ones.

Part of the difference is not the formula: gear changes between the clear and the day NEXON saves the character. That is why the 25 clears of Hard Kaling in that archive are left out everywhere, 22 of them here. Their scores are all near 100,000, but the saved characters have up to 2.6 times the Combat Power that goes with it, and all other clears of her say she needs more. No other boss shows that. With them the second line would say 1.1% and 5.4%. We also chose the settings of the fit by this test, on the same 304 clears, so for new players it may be a little worse.

**A boss % is further off than a score.** Damage grows faster than the score: 1% of score is about 2.5% of damage below 80,000, 3% at 100,000 and 4% at 120,000.

**Boss lines.** One model reads about 1,050 solo clears that Korean players posted with their score since 18 June 2026. It works out the line of each boss, how strong each class is, and how much damage players had to spare. [How it works](DETAILS.md#7-boss-lines). We tested it on the eight bosses with the most clears, by hiding all but a few of them, ten times each:

| Clears left | Half within | Nine in ten within |
| ---: | ---: | ---: |
| 0, only HP and the boss's other difficulties | 0.6% | 3.1% |
| 1 | 0.7% | 2.0% |
| 2 | 0.7% | 1.7% |
| 4 | 0.4% | 2.0% |
| 8 | 0.4% | 1.1% |
| 16 | 0.2% | 0.7% |

One clear alone can still mislead: the worst of the 80 draws moved the line of Extreme Lotus by 7%.

On all 23 lines with clears and a known fight, HP is 4.3% off (3.2% in 2.30.0: Gloom and Will need less than their HP says, by the few new clears they have, and that moves what HP says for the others). If other difficulties of the boss have clears the line is 1.4% off, and 1.1% with one clear of its own. The least certain line is Damien, about 4%: the five classes with older clears of him disagree. Gloom is next with 3.4 to 3.8%.

<details><summary>All lines: the score that just clears the boss alone in its time limit</summary>

± is how far off the line itself can be, in % of score, by the count of the model. We checked that on 23 lines by hiding their own clears: 19 came back within their ±, all within twice that. Those lines are all above 25,000. Below, the score itself is less tested, and that is not in the ±. It also says nothing about how well you play.

<!-- lines -->

| Boss | Line | ± | From |
| --- | ---: | ---: | --- |
| Normal Lotus | 3,360 | 2.1% | HP and mechanics |
| Hard Lotus | 12,360 | 2.1% | older solo clears and HP |
| Extreme Lotus | 64,750 | 0.6% | 39 solo clears |
| Normal Guardian Angel Slime | 6,010 | 3.4% | HP and mechanics |
| Chaos Guardian Angel Slime | 21,360 | 3.0% | older solo clears and HP |
| Normal Damien | 3,060 | 4.0% | HP and mechanics |
| Hard Damien | 13,050 | 3.8% | older solo clears and HP |
| Easy Lucid | 6,400 | 3.3% | HP and mechanics |
| Normal Lucid | 8,620 | 3.3% | HP and mechanics |
| Hard Lucid | 21,360 | 2.2% | 8 solo clears |
| Easy Will | 7,290 | 3.4% | HP and mechanics |
| Normal Will | 8,670 | 3.3% | HP and mechanics |
| Hard Will | 17,040 | 2.9% | 1 solo clear and HP |
| Normal Gloom | 9,140 | 3.8% | HP and mechanics |
| Chaos Gloom | 17,870 | 3.4% | 1 solo clear and HP |
| Normal Darknell | 8,630 | 3.4% | HP and mechanics |
| Hard Darknell | 18,300 | 3.0% | 1 solo clear and HP |
| Normal Verus Hilla | 14,590 | 2.0% | older solo clears and HP |
| Hard Verus Hilla | 19,420 | 1.5% | 4 solo clears and HP |
| Hard Black Mage | 27,390 | 1.4% | 14 solo clears |
| Extreme Black Mage | 96,200 | 0.4% | 25 solo clears |
| Normal Seren | 26,530 | 1.4% | 5 solo clears |
| Hard Seren | 38,060 | 0.8% | 17 solo clears |
| Extreme Seren | 106,290 | 0.2% | 49 solo clears |
| Easy Kalos | 30,060 | 0.9% | 7 solo clears |
| Normal Kalos | 47,810 | 0.5% | 19 solo clears |
| Chaos Kalos | 92,600 | 0.3% | 118 solo clears |
| Extreme Kalos | 134,360 | 0.9% | HP and mechanics |
| Easy First Adversary | 34,600 | 0.7% | 16 solo clears |
| Normal First Adversary | 52,810 | 0.5% | 16 solo clears |
| Hard First Adversary | 109,080 | 0.2% | 90 solo clears |
| Extreme First Adversary | 141,730 | 0.8% | HP and mechanics |
| Easy Kaling | 40,120 | 0.8% | 15 solo clears |
| Normal Kaling | 71,350 | 0.6% | 13 solo clears |
| Hard Kaling | 107,470 | 0.2% | 215 solo clears |
| Extreme Kaling (party) | 99,560 | 0.8% | HP and mechanics |
| Easy Bellona | 43,850 | 0.9% | 15 solo clears |
| Normal Bellona | 87,290 | 0.4% | 62 solo clears |
| Hard Bellona | 125,120 | 0.2% | 40 solo clears |
| Normal Malefic Star | 69,470 | 0.6% | 19 solo clears |
| Hard Malefic Star | 117,780 | 0.3% | 26 solo clears |
| Normal Limbo | 99,640 | 0.8% | 4 solo clears and HP |
| Hard Limbo | 119,790 | 0.2% | 51 solo clears |
| Normal Baldrix | 105,970 | 1.0% | 2 solo clears and HP |
| Hard Baldrix | 130,060 | 0.4% | 9 solo clears |
| Normal Jupiter | 110,590 | 0.4% | 15 solo clears |
| Hard Jupiter (party) | 124,580 | 1.0% | HP and mechanics |

<!-- /lines -->

</details>

Please keep in mind:

- **The % is about damage only.** 100% means enough damage in the time limit when you play well. It does not know mechanics, deaths or time spent dodging.
- **The scale is not independent.** The scores behind the clears are the ones that players saw on Maplescouter, and many try a boss once it shows them 100%. So a very good player can clear with less than our line.
- **Two bosses have a party's line** (`party` in the result): Extreme Kaling and Hard Jupiter. 100% there means that a full party of players like you has enough damage.
- **In GMS, plan on 110 to 130%.** 100% is just enough damage if no mistake costs you any. We checked 44 GMS solo clears of 24 classes whose players posted their score. Whoever won had enough damage, so all should have 100% or more by our count. 38 do. Five had 90 to 99%, and a Zero beat Extreme Lotus with what we call 78%. The middle is 117%, and half of all had between 107 and 132% ([the list](DETAILS.md#5-class-and-attack-speed)). All are from before the bosses changed on 11 November 2026. The closest one since then is [a Kanna at Hard Bellona](https://www.youtube.com/watch?v=F_XDoGdvGu4) with one second left and 1.0 billion Combat Power in a Heroic world: about 121%, and 96% if Kanna counted like the average class. Two older minimum clears of a Battle Mage, also with only a Combat Power, come out at [146 to 178%](DETAILS.md#5-class-and-attack-speed). Newer clears help a lot: [send a clear](../../issues/new/choose). A class, a boss, your Combat Power and a time are enough.
- **The same stats count 2% less here than in Korea.** It was 11% up to version 2.4.0, and that was too much. Two things say so now. Korea's patch of September 2026, which GMS does not have yet, gave [the average class only about 1%](https://www.inven.co.kr/board/maple/5974/7162098) on a dummy. And six classes have solo clears of the same boss from the same months in GMS and in Korea: the same score did 2% less in GMS in the middle, with its attack speed taken out ([the pairs](DETAILS.md#5-class-and-attack-speed)). Five of the six are between 4% less and 2% more. The Paladin is 40% less, which may be the player. The old number came from counting clears of 2024 forward by a rate that we had only measured on newer ones.
- **Hard Lucid depends on your burst.** Her last phase is one burst of 45 seconds. So there, and only there, the % also counts how much of its damage your class deals in one burst: a Kanna 19% more than the median class, a Bow Master 14% more, a Kaiser 14% less ([all of them](DETAILS.md#5-class-and-attack-speed)). [A Bow Master did it with 18,800](https://www.inven.co.kr/board/maple/2296/182443), Lethes needed 21,260 to 23,030. The burst tests are from strong characters. With low HEXA levels yours may be weaker.
- **Kaling and Mayrin have a lot of luck in them.** What they do in a run decides more than a few % of damage. Take their % with care. Mayrin, the boss of the Challenger worlds, is only on the website.
- **Kanna has luck in her too.** Her Shikigami give each other free skills by chance. Her class number is the average of whole test runs, and over a long fight the luck [evens out](DETAILS.md#5-class-and-attack-speed). One burst can be far stronger or weaker, so take her % at Hard Lucid with care, which rests on the average burst.
- **Hard Darknell, Chaos Gloom and Hard Will** have one newer clear each, far below what else we know. Hard Darknell: a Hero with 14,600, where older clears, a list of 2024 and HP say 18,520 to 19,460, and we say 18,300. Chaos Gloom: a Hero with 15,300, where older clears and HP say 18,790 and 19,270, and we say 17,870. Hard Will: a Bow Master with 14,000, where the others say 17,270 to 17,710, and we say 17,040. For Gloom and the Guardian Angel Slime we had to guess how much of the damage falls into the moments when they take more. That can move what HP says by about 5% either way. Older clears of the hard versions hold their lines, to 3.0 to 3.4% there and 3.4 to 3.8% for the normal ones.
- **What each HEXA core is worth is measured for 48 classes,** by one to five players each, in NEXON's own training room or on a dummy. Kanna, Hayato, Lynn and Mo Xuan get the average of those, with their own Origin and Ascent. Sia Astelle and Erel Light have one test each. GMS has the skills from before Korea's update of September 2026, and [only tests from before it](DETAILS.md#3-hexa-levels) show those. Only for Shadower we have none yet, so that one is less certain. What a core does through a buff comes from the skill text.
- **The Ascent skill counts for a fight of 20 minutes.** It can be used [three times in a boss battle](https://maplestorywiki.net/w/HEXA_Matrix), so there it is a little less than 2% of the damage. In a fight of 10 minutes it is worth about twice as much.
- Scores above about 145,000 are beyond every clear we have.
- **Low scores rest on few clears.** Of the 304 clears behind the curve 19 are below 60,000 and 2 below 45,000. Down there it follows dummy tests. A line near 10,000 that rests on HP moves by about 5% when we draw the players again, on top of the error of HP itself.
- **Below about 22,000 our score may read higher than Maplescouter's.** Four Korean players posted scores of 13,000 to 16,400 with 14 to 16.8 million Combat Power. With the cores that are usual there we would say 19,300 to 21,100. Two of them were new characters in a Challengers World and one had a class that was only just out, so fewer cores and less ignored defence may explain a part. From 25,000 up the same check on 26 players is within 5% for half of them and within 16% for all. The boss % suffers less, because the line of an easy boss comes mostly from its HP, through the same curve as your score.

## Use it

```js
import { calculate } from './formula.mjs';

const result = calculate('kanna', {
  level: 285, arcaneForce: 1350, sacredForce: 660,
  attackSpeed: 9,                                 // 10, 9 or 8. Leave it out for the usual one of the class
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

- Only know your Combat Power? Give `combatPower: 250_000_000` instead of `stats`. Add `iedPct` with your Ignore Defense, above all if it is below 90.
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

**4. Class.** `class number × 1.045`. The class number comes from GMS boss tests and Korean clears together. The 1.045 is the average gain from attack speed 8 to 10, because the lines come from Korean characters at 8. For Kanna that is 1.20 × 1.045 = 1.25. At Hard Lucid the [burst of the class](DETAILS.md#5-class-and-attack-speed) comes on top.

**5. Boss %.** `boss damage at your score × class × level × force ÷ boss damage at the line`.

## Where the numbers come from

| What | From |
| --- | --- |
| What a score is worth, and the 100% lines | Korean solo clears on [MapleBossLab](https://maplebosslab.com), and clears that players posted on the class boards of [Inven](https://www.inven.co.kr/board/maple/) |
| Stats, gear and HEXA levels of those characters, only used as medians and fits | **Data based on [NEXON Open API](https://openapi.nexon.com/)** |
| Class damage in GMS, bursts, Origin and Ascent, attack speed | [GMS Class Data Collection](https://docs.google.com/spreadsheets/d/1qjXsESUrbj9YlxdiSQw6-oD7nttqKuBYSQu2q-Ue3zM/) by **Drogon**, and everyone who ran the tests |
| Second opinion on class damage | [GMS Heroic Data Collection](https://docs.google.com/spreadsheets/d/1oNXH0_ffGNR3txWjvzcvTszTq7qS7zvfMvh80o4-Pc0/) by **Ereklo_Game**, and everyone who ran the tests |
| What each HEXA core is worth | results of NEXON's training room from the [NEXON Open API](https://openapi.nexon.com/game/maplestory/?id=55), 48 classes, and the game's battle analysis with every core at 30, posted by players of 24 classes on [Inven](https://www.inven.co.kr/board/maple/). [All posts](DETAILS.md#3-hexa-levels) |
| HEXA cores of Sia Astelle and Erel Light | their players' sheets: [Sia](https://docs.google.com/spreadsheets/d/1BDsJwMWZPjoNdV22_KSYxoLBQxcZ9Ls-WIXg5AzpO4E/), [Erel](https://docs.google.com/spreadsheets/d/1ZaHBpObiHw52asuVT6pHUNlkGIt_bm4nk1I2iUFAi7g/) |
| Boss HP and mechanics, skill texts | [MapleStory Wiki](https://maplestorywiki.net), [Orange Mushroom's Blog](https://orangemushroom.net), GMS and KMS patch notes |
| Boss level, defence and force, growth of some HEXA cores | masonym.dev |
| Damage formula, level and force tables | [Grandis Library](https://grandislibrary.com/content/stat-terms), [MapleStory Wiki](https://maplestory.fandom.com/wiki/Damage_Formula) |
| What buffs give and how long they last | the items' own texts in GMS v.270, read through [maplestory.io](https://maplestory.io), and GMS patch notes |
| The idea of a converted score, and its scale | [Maplescouter](https://maplescouter.com) |

**What we have from Maplescouter, and what not.** The scale is theirs: we fitted our curve on 304 scores that players posted with their clears, and those players read their score there. Nothing in here is taken from their tables, their page code or their results. The first version of this repo did use those, so we took it down.

Apart from the authors credited here no player is named in this repo, and no single character's stats are in it.

**Want to help?** Boss clears, corrections and pull requests are welcome: [how to contribute](CONTRIBUTING.md).

Is your work in here and you want it named, changed or taken out? [Open an issue](../../issues/new/choose) and it will be done.

## Used by Lucid Ledger

This is the formula behind [lucidledger.app](https://lucidledger.app). There you can use it with your own character, without any code.

**No GitHub account?** You can help from the site as well: [send a boss clear or report a mistake](https://lucidledger.app/#contact) with the forms at the bottom of the page. You do not need an account for that.

Not associated with NEXON or with Maplescouter. MapleStory is a trademark of NEXON Co., Ltd.

Made with love for the MapleStory community.
