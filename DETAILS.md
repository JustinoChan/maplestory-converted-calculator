# Every step in detail

What you need to build the formula again without reading the code. The short version is in the [README](README.md#how-it-works).

## 1. Stats to damage

```
damage = k ÷ 100 × stat value × attack × damage part × critical part × defence part × extras

stat          = (base + added) × (1 + % ÷ 100) + flat              for main, second and third stat
attack        = (attack + added) × (1 + (attack % + attackPct of the class) ÷ 100)
damage part   = 1 + (damage % + boss damage % + added) ÷ 100
critical part = 1.35 + (critical damage + added + critDamagePerRate × critical rate) ÷ 100
defence left  = (1 − Ignore Defense in the window) × added.defenceLeft × what the form changes
defence part  = 1 − 3 × defence left, at least 0.21
```

- `added` in `data/score.json` is what the buffs of a boss fight give, the same for every class. `stat` goes in **before** the stat %. It comes from the texts of the items and skills:

| Added | From |
| --- | --- |
| ATT 265 | all buffs of `data/form.json` with their `usual` level |
| Damage 249% | 48 from buffs, 96 from links that only work in a fight, 60 from guild skills, 45 from a Lv 5 Continuous Ring |
| Critical damage 43% | Sayram's Elixir, a tempering potion and the guild skill |
| Stat 57 | stat pill, VIP Buff, and Collector's Elixir for 8 of 20 minutes |

- `attackPct` of a class is 26% from buffs and the Continuous Ring, plus 68% × the share of its damage that falls into the 20 seconds of a Ring of Restraint. That share is from GMS dummy tests.
- `critDamagePerRate` is only there for Bow Master, Marksman, Pathfinder, Wind Archer, Mercedes, Wild Hunter and Kain. It is [Critical Reinforce](https://maplestorywiki.net/w/Critical_Reinforce): half of the critical rate as critical damage while it is on.
- `k` makes the formula agree with Combat Power on real stat windows of the class. The six classes Korea does not have get the average one, because their extra damage is in the class factor.
- `third` is the second secondary stat of Shadower, Dual Blade and Cadena, and the third stat of Xenon.
- **Demon Avenger:** `main` is HP and `second` is STR. HP from level and AP is 545 + 90 × level (or your own number as `pureHp`). Stat value = floor(that ÷ 3.5) + 0.8 × floor(the rest ÷ 3.5) + STR.
- The 0.21 keeps a score for characters with little Ignore Defense. Against 380% defence there is no such floor.
- Without a Genesis or Destiny weapon the damage is divided by 1.1.
- **Heroic worlds** give more final damage: 15% below level 100, 20% from 100, 25% from 150, 35% from 200, 45% from 250 ([GMS v.252 notes](https://www.nexon.com/maplestory/news/update/17655/v-252-go-west-patch-notes)).

### From Combat Power alone

`damage = Combat Power × e^(lnDamage)`. `lnDamage` is in `data/gms.json` for each class at 41 Combat Powers (`points`), with straight lines between them on a log scale of Combat Power. Your form is weighed with the stats that usually go with that Combat Power, from the same file. `liberated` does nothing here, because Combat Power already shows the weapon.

**Heroic worlds.** Combat Power has the final damage of a Heroic world in it, so it is not added again. The usual stats are from Korea, which has no such world, so they are read at the Combat Power without that part. The stat window does not show it, so with full stats it is added.

Up to version 2.5.0 it was added here too. Two things say that this was wrong. The [MapleStory Wiki](https://maplestorywiki.net/w/Combat_Power) names Heroic among the things that Combat Power counts. And seven Heroic characters whose players posted a score and a Combat Power, with the HEXA levels that are usual at that Combat Power:

| Class | Combat Power | Posted score | Ours | Ours, bonus added again |
| --- | ---: | ---: | ---: | ---: |
| Ice/Lightning | 739M | [117,400](https://www.youtube.com/watch?v=A9elWaNlzIc) | −3.0% | +7.1% |
| Bow Master | 587M | [105,200](https://www.youtube.com/watch?v=9XHGVIyFz28) | +1.0% | +13.0% |
| Night Lord | 530M | [106,356](https://www.youtube.com/watch?v=OXIWaXFb_cQ) | −4.8% | +7.6% |
| Night Lord | 466M | [100,000](https://www.youtube.com/watch?v=0XL4IcvNjFk) | −3.7% | +10.0% |
| Lynn | 236M | [70,159](https://www.youtube.com/watch?v=OYTFL0yX5-U) | −0.6% | +20.8% |
| Ice/Lightning | 157M | [62,733](https://www.youtube.com/watch?v=t-yJ2tIOwtc) | −11.7% | +9.0% |
| Illium | 33.6M | [27,162](https://www.youtube.com/watch?v=G17G-1npjbk) | +2.5% | +19.5% |
| **Middle** | | | **−3.0%** | **+10.0%** |

The first Night Lord's score is the one for Kaling. The second Ice/Lightning has no Genesis weapon. We do not know the real HEXA levels of any of them.

## 2. The form

An empty form is the usual setup. Everything here counts as the difference to it. The usual status damage, elemental resistance and cooldown are those of the middle one of 351 strong Korean characters.

| Option | Usual | What it does |
| --- | --- | --- |
| `buffs` | see `usual` in `data/form.json` | what each buff gives |
| `guild`: `boss`, `damage`, `crit`, `ignoreDefence` | 15 each | 2% a level |
| `missingLinks` | none | takes that link away: `ark`, `illium`, `cadena`, `kain`, `angelic-buster`, `explorer-mage`, `explorer-thief` |
| `restraintRing`, `continuousRing` | 5, up to 6, 0 = none | `rings` in `data/form.json`: ATT % by level for Restraint (spread over the fight), [ATT %, damage %] for Continuous. Two rings below level 4 cannot be worn together, so the better one for your stats counts |
| `statusDamagePct` | 14, at most 22 | damage against monsters with a status, added to damage %. **Less than 14 lowers the score** |
| `cooldownPct` | 6, at most 6 | cooldown reduction: damage × (1 + 0.3 × it) ÷ 1.018, with `it` as a part of 1. **Our estimate, nobody has measured it** |
| `elementIgnorePct` | 5, at most 5 | ignored elemental resistance: damage × (1 + it) ÷ 1.05 |
| `oneHanded` | off | one-handed weapon on Hero, Paladin and Dawn Warrior: the ratio of the two weapon constants |
| `destinyStage2` | off | Destiny weapon at stage 2: 10% ATT for 60 of every 120 seconds, 5.8 to 7.9% by class |

Guild skills count for the whole fight. In the game they last 2 minutes a level, so below level 10 they run out before a fight of 20 minutes ends and the % is a little high.

Outside the form there is `classDamagePct`: your own number for the class instead of the tested one, 0 counts it like the average Korean class.

## 3. HEXA levels

```
share = (rest + Σ share × (before + (1 − before) × way)) ÷ (rest + Σ share)
```

- `hexa.cores` in `data/score.json` holds [`share`, `before`, `first`] for each core. `before` is what counts at level 0 already, from the skill that the core improves.
- `way` goes from 0 at level 0 to 1 at level 30: `first + (1 − first) × (level − 1) ÷ 29`. The boost cores have steps of their own, `boostWay`, and so has Sol Hecate: `first × (280 + 20 × level) ÷ 300` up to level 29, because the last part of the skill only comes at 30.
- A core that a class does not have (`absent`) counts as maxed.
- **What a core is worth is measured.** The game's own battle analysis shows how much of the damage each skill deals. Players of 21 classes posted it with every core at 30: [Battle Mage](https://www.inven.co.kr/board/maple/2295/304965), [Blaster](https://www.inven.co.kr/board/maple/2294/463778), [Blaze Wizard](https://www.inven.co.kr/board/maple/2295/304525), [Dark Knight](https://www.inven.co.kr/board/maple/2294/463327), [Dawn Warrior](https://www.inven.co.kr/board/maple/2294/476712), [Demon Avenger](https://www.inven.co.kr/board/maple/2294/467026), [Demon Slayer](https://www.inven.co.kr/board/maple/2294/470325), [Dual Blade](https://www.inven.co.kr/board/maple/2297/311082), [Evan](https://www.inven.co.kr/board/maple/2295/303875), [Fire/Poison](https://www.inven.co.kr/board/maple/2295/303791), [Hoyoung](https://www.inven.co.kr/board/maple/2297/335593), [Ice/Lightning](https://www.inven.co.kr/board/maple/2295/288673), [Kaiser](https://www.inven.co.kr/board/maple/2294/477175), [Lara](https://www.inven.co.kr/board/maple/2295/288381), [Luminous](https://www.inven.co.kr/board/maple/2295/304283), [Mihile](https://www.inven.co.kr/board/maple/2294/447759), [Night Lord](https://www.inven.co.kr/board/maple/2297/337816), [Phantom](https://www.inven.co.kr/board/maple/2297/342191), [Ren](https://www.inven.co.kr/board/maple/2294/448991), [Shadower](https://www.inven.co.kr/board/maple/2297/335232), Wind Archer ([1](https://www.inven.co.kr/board/maple/2296/189389), [2](https://www.inven.co.kr/board/maple/2296/188137)). One test each, two for Phantom and Wind Archer, five and a half minutes on a dummy. Where there is one, it is from after the balance update of 17 September 2026 or the test server just before it.
- Without a skill core all of its skill is gone. Without a boost core 37.5% of its skill is gone, because level 30 adds 60%. Without a mastery core the older skill comes back, and the skill texts say how strong that one is. A skill that only the core gives is gone. A mastery core that also raises another skill takes that part along: Dual Blade's second one adds 75 points to Phantom Blow's 485% and the fourth 72, so 75 of 632 parts of Phantom Blow go without the second.
- In the middle a class loses this much of its damage without the core: Origin 5.1%, Ascent 7.2%, third skill 2.6%, mastery 5.0 to 7.0% each, boost 2.0 to 2.7% each, Sol Hecate 4.5%, class branch 2.8%. The fit on real clears may move the measured numbers a little, the Ascent skill the most.
- **Classes differ a lot.** Demon Slayer's second mastery core is worth 13.1%, Lara's second one 12.6%, Demon Slayer's first one 1.5%. One core is worth nothing in these tests, because the player did not use the skill on a boss: Battle Mage's Altar of Annihilation.
- **The third skill core counts as it is in GMS.** Korea made these skills stronger on 17 September 2026, and most of the tables are from after that. From the skill texts of both versions the GMS skill does 71% of the Korean one in the middle, from 34% (Dark Knight) to 111% (Paladin). That will go once GMS has the update.
- The other classes get the average of the 21. Their Origin and Ascent also follow GMS dummy tests of each class, and the first two mastery cores the skill texts. Sia Astelle and Erel Light are from their players' sheets.
- Sol Hecate starts lower than other cores: level 1 gives 29% of level 30. Styx, one of her three parts, does next to nothing since the update of 17 September 2026 (0.02 to 0.06% of the damage), so it is not counted. The branch core gives 11% at level 1.
- A table does not show what a core does through a buff or by turning a skill into another one. Three cores work only or mostly like that, so they count like the average: Mihile's first boost core, Shadower's third skill core and Hoyoung's first boost core.
- The picture of the Shadower leaves out skills below 1.2%. For two of them we put in a guess: Shadow Assault 0.6% and a part of Sol Hecate 0.65%.
- The branch core improves an older skill. What that skill did before comes from the texts of both versions. Three classes were also tested before the core existed, and those tests agree.

## 4. Damage to score

`damage = curve(score)`, solved for the score. `curve` is a cubic Hermite curve through the points `x`, `y` with the slopes `m`. Above its last point it goes on at the last growth rate.

There is a second curve, `bossPower`: how much boss damage a score stands for. It is a little steeper than the first one: partly because defence counts for less on a strong character, partly because real clears say so. Between two difficulties of one boss, where clears and HP are both known, each 1% of score brings 0.07% ± 0.03% more damage than on a dummy (8 bosses, 21 lines). Everything that is real boss damage (class, attack speed, level, force) counts on it.

This curve can be tested without any calculator: two difficulties of one boss are nearly the same fight, and the game says how much more HP the harder one has. Between the clears of 18 such pairs, from 26,000 to 124,000, the slope is within about 0.2 of ours for 16 of them, and the same as ours on average, weighted by distance (0.01 lower). The other two are Easy to Normal First Adversary (0.6 off) and Normal to Hard Limbo (0.7 off). This test uses the clears alone, not the mixed lines of section 7, because those already use the curve. Below 26,000 there is nothing to test it with. Of the 304 clears behind the curve only 19 are below 60,000 and 2 below 45,000, so down there it rests on dummy tests. We tried to fit the curve to these pairs as well. With a boss hidden from that fit its pairs came out 3.3% off instead of 3.5%, nearly all of it from Easy to Normal First Adversary, so we left it.

**380% defence.** The step from 300% to 380% is worked out once, at your HEXA score:

```
damage against 380% = damage × max(0, 1 − 3.8 × defence left) ÷ defence part ÷ ratio at that score
```

`ratio` is what the usual character with that score has left. Maxed Sacred symbols add 20 to the damage %, for the bosses of their region. Without `maxedSymbols` it is on for all of them from 660 Sacred Force. It is never on for Extreme Lotus, which has no symbol. Baldrix and Jupiter have Grand Sacred symbols of their own, which a total of 660 does not show. If you know which symbols you have maxed, name their bosses in `maxedSymbols`.

## 5. Class and attack speed

`factor = bossDamage of the class × 1.045 × (1 + own gain) ^ ((attack speed − 10) ÷ 2)`, in `data/gms.json`. The own gain is that of the class from attack speed 8 to 10.

With `awakenBug: true` Lynn counts with 1.192 (`lynnWithAwakenBug`) instead of 1.048. That is the row of the same sheet in which she uses [Focus] Awaken on herself, which needs somebody else in the party.

**Kanna's luck.** When one of her Shikigami uses a skill, the next one [has a chance to Resonate](https://maplestorywiki.net/w/Kanna/Skills) and then uses an Order skill for free. The game does not say how big the chance is, so the average can only come from tests. Her number is the average of three boss runs by one player. At the same score they lie about 3% around their middle. Three dummy runs in the second sheet lie about 1% around theirs, so over whole runs of 5 minutes 40 her luck mostly evens out, and over 20 minutes more so. A single burst is another matter: the two later bursts of one run were 318 and 576 trillion, 81% apart, where the middle of 59 runs of all classes is 7%. Skills that are only ready every second burst may be part of that.

**The class numbers next to clears.** [A Korean list of April 2025](https://www.inven.co.kr/board/maple/5974/4849446) has the weakest solo clear of Extreme Lotus by class. A class that needs a lower score for the same boss deals more, so the list can be compared with our tests: for the 29 classes with a clear near the minimum, half agree within 7%. The list is a year and a half older than the tests, and it depends on the players. Furthest off is the Demon Avenger, 34% stronger in the list than in our single test.

**GMS next to Korea: 2% less for the same stats, the attack speed apart.** Solo clears of Extreme Lotus by the same class, from about the same months, that took nearly the whole time or were called the minimum. Both had the old HP and 30 minutes:

| Class | GMS | Korea | Damage for the same score |
| --- | --- | --- | ---: |
| Dawn Warrior | [92,800](https://www.youtube.com/watch?v=grzF3MC5n-E), September 2024 | 94,000 to 95,000, named in that video | 1.02 |
| Battle Mage | [90,096](https://www.youtube.com/watch?v=4veH3b9HUkI), September 2024 | 81,150, April 2025 | 0.99 |
| Zero | [75,000](https://www.youtube.com/watch?v=8LxLIJ_xxno), December 2024 | [83,000 in 28 minutes](https://www.inven.co.kr/board/maple/2294/381616), August 2024, and 72,000, April 2025 | 0.99 |
| Khali | [78,311](https://www.youtube.com/watch?v=SVDr5l4M22E), February 2025 | 76,400 and 79,835, April 2025 | 0.98 |
| Demon Avenger | [74,800](https://www.youtube.com/watch?v=WmD3ED2nmus), set out to match the Korean one | 74,986, named in that video | 0.96 |
| Paladin | [83,660](https://www.youtube.com/watch?v=_aTycjgLgEY), December 2025 | 79,886, April 2025 | 0.59 |

The Korean ones of April 2025 are from [a list of 41 classes](https://www.inven.co.kr/board/maple/5974/4849446). Between two days we count 1.67% of score a month, which is how fast the Korean minimums fell from summer 2024 to April 2025 (the middle of four classes, 1.4 to 2.1%). The middle of the six is 0.98. A dummy says 0.99: that is what [Korea's patch of September 2026](https://www.inven.co.kr/board/maple/5974/7162098), which GMS does not have, gave the average class. We use 0.98.

**Checked on GMS solo clears.** A player who won dealt at least the damage of the boss, so our % for that day should not be below 100. These are solo clears whose players posted their Maplescouter score. All are from before 11 November 2026, when GMS cut the bosses' HP and the time to 20 minutes (v.272), so they count with the HP and the 30 minutes of that day, and with the 1% a month that scores of that time read higher ([section 7](#7-boss-lines)). That share is measured on clears of up to 16 months, so older ones are left out here:

| Class | Boss | Score | When | Our % | |
| --- | --- | ---: | --- | ---: | --- |
| Khali | Extreme Lotus | [78,311](https://www.youtube.com/watch?v=SVDr5l4M22E) | February 2025 | 112% | |
| Mo Xuan | Extreme Lotus | [76,000](https://www.youtube.com/watch?v=wZ7AZirMXOc) | September 2025 | 121% | |
| Demon Avenger | Normal Kalos | [62,311](https://www.youtube.com/watch?v=vy6a9UubD4Y) | July 2025 | 122% | about 28:44 of 30:00 |
| Paladin | Extreme Lotus | [83,660](https://www.youtube.com/watch?v=_aTycjgLgEY) | December 2025 | 140% | called the minimum |
| Dark Knight | Normal Baldrix | [116,780](https://www.youtube.com/watch?v=gWxti6q8I0Y) | August 2026 | 147% | |
| Dark Knight | Chaos Kalos | [108,294](https://www.youtube.com/watch?v=AoTYceio9TM) | February 2026 | 147% | |
| Cadena | Extreme Lotus | [85,000](https://www.youtube.com/watch?v=BrGw81ZKqgA) | August 2025 | 155% | |
| Lynn | Extreme Lotus | [84,000](https://www.youtube.com/watch?v=YpErqg_CY1w) | February 2026 | 165% | |
| Shadower | Hard Seren | [58,700](https://www.youtube.com/watch?v=bbIezpanB6U) | September 2025 | 249% | 1 second left |

Three more solo clears took the whole time or were called the minimum, but show only a Combat Power. So their score is ours, with the HEXA levels that are usual at that Combat Power. The search did not say which world the Battle Mage is in, so there are two numbers:

| Class | Boss | Combat Power | When | Our %, Interactive | Heroic |
| --- | --- | ---: | --- | ---: | ---: |
| Kanna | Hard Bellona | [1.0B](https://www.youtube.com/watch?v=F_XDoGdvGu4) | December 2026 | | 130% |
| Battle Mage | Normal First Adversary | [191M](https://www.youtube.com/watch?v=AoPNlaUUBmI) | before November 2026 | 172% | 156% |
| Battle Mage | Normal Kalos | [174M](https://www.youtube.com/watch?v=kQHRMO5UDS0) | before November 2026 | 171% | 153% |

What they cannot settle: the class damage is from tests of late 2026, and classes changed in two years. The months are counted back from the age that a video search shows. And a run that takes the whole time is not always one with too little damage, as the Shadower shows.

## 6. Level, force and the boss %

`boss % = factor × bossPower(score) × level ÷ 1.2 × force ÷ counted ÷ bossPower(line)`, because the lines count level and force as full.

| Your level next to the boss | −10 | −9 | −8 | −7 | −6 | −5 | −4 | −3 | −2 | −1 | 0 | +1 | +2 | +3 | +4 | +5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Damage × | 0.75 | 0.78 | 0.80 | 0.83 | 0.85 | 0.88 | 0.918 | 0.9672 | 1.007 | 1.0584 | 1.10 | 1.12 | 1.14 | 1.16 | 1.18 | 1.20 |

Further below it is 2.5% less per level, rounded up to a whole %.

| Arcane Force, share of what the boss asks | 0% | 10% | 30% | 50% | 70% | 100% | 110% | 130% | 150% |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Damage × | 0.1 | 0.3 | 0.6 | 0.7 | 0.8 | 1 | 1.1 | 1.3 | 1.5 |

Sacred Force: +1% for every 2 points above what the boss asks, up to +25%. −1% for every point below, but never under 5% of the damage.

Each boss has one level, defence and force in `data/bosses.json`, those of its hardest phase. If you are short on level or force there, the real fight is easier than the % says. For Will the sources disagree on whether GMS still asks for Arcane Force since v.272. Here it does.

## 7. Boss lines

The line is the score that just clears the boss alone in its time limit. `from` in `data/bosses.json` says what it rests on, in this order:

1. `timed clears`: Korean solo clears with a time. Each says how much damage a score did per minute, so together they say which score needs the whole time.
2. `weakest clears`: the 5th percentile of the scores that cleared it alone, for bosses with at least 10 of them.
3. `posted clear and HP`: players posted one to eleven solo clears with a score, in most cases as the minimum or near it. All are from after 18 June 2026, when Korea cut boss HP and set 20 minutes. Of several scores the 5th percentile counts, which is close to the lowest: most players have a little damage to spare. The line is a weighted middle: every posted clear has one vote, what HP and the boss's other difficulties say has one, and older clears have one where there are any. See below.
4. `posted clear`: the same clears without the other two. For the Black Mage (we had to assume how much his shields shrank), Hard Lucid (her last phase is one burst), and Hard Baldrix and Normal Jupiter (no other difficulty with a new clear).

   The lines count level and force as full. For posted clears we take what the 30 players nearest to that score in our data have of it. That is all of it everywhere except at Normal Jupiter: he is level 295, so only level 300 gets the full bonus, and players at that score have 93% of it. For the Black Mage full means 1,452 Arcane Force. 212 of 350 players have a second set of Hyper Stats saved that takes them there.
5. `older clears`: solo clears at or near the minimum from before 18 June 2026, put into today's HP, time and scores, together with the line that HP gives. See below.
6. `HP`: the boss's HP next to the bosses above, divided by what full force gives (150% damage for Arcane Force, 110% against the Black Mage, 125% for Sacred Force, nothing for bosses without force), with what the fight adds: shields, heals, and phases in which you deal more or less damage.

**Checked on clears that were not used.** Players of the Korean class boards write their score into the title when they beat a boss alone. These are such clears from August to 16 December 2026, one per class and difficulty, the one with the lowest score. None of them went into a line. Some of the players may also be among the 304 clears behind the score. We read the titles, and opened the posts with the lowest scores: three titles that look like a clear were a failed or unfinished run, and are left out.

| Boss | Classes | Lowest score | 5th percentile, as a line | Our line | Off |
|---|---:|---:|---:|---:|---:|
| Chaos Kalos | 17 | [88,887](https://www.inven.co.kr/board/maple/2294/473482) | 90,410 | 91,600 | -1.3% |
| Normal Bellona | 13 | [84,261](https://www.inven.co.kr/board/maple/2296/193782) | 84,910 | 85,760 | -1.0% |
| Hard Kaling, Destiny mission | 19 | [98,353](https://www.inven.co.kr/board/maple/2297/340262) | 105,220 | 106,210 | -0.9% |
| Hard Kaling | 6 | [105,692](https://www.inven.co.kr/board/maple/2297/339297) | 106,680 | 106,210 | +0.4% |
| Hard First Adversary | 8 | [106,991](https://www.inven.co.kr/board/maple/2294/477825) | 107,900 | 108,710 | -0.8% |
| Extreme Seren | 6 | [104,600](https://www.inven.co.kr/board/maple/2296/192102) | 105,510 | 105,400 | +0.1% |
| Hard Bellona | 5 | [124,000](https://www.inven.co.kr/board/maple/2298/232884) | 124,650 | 124,090 | +0.4% |
| Root mean square | 74 | | | | 0.8% |

"As a line" adds the full level and force bonus. The Destiny mission gives 20% final damage, which is counted back. Extreme Lotus has only four such clears ([63,786](https://www.inven.co.kr/board/maple/2298/233524) is the lowest). They are 1.6% below her line if the players had the full level bonus, and 4.4% if they had what is usual at that score. That player writes that they took gear off for the run, so the first is closer.

**Why posted clears are mixed, and with which weight.** One or two clears depend on the class and the player. We drew some of the clears above at random, many times, and compared with the lines that rest on dozens of clears:

| Clears drawn | Alone | Middle of clears and HP | One vote for each clear, one for HP |
|---:|---:|---:|---:|
| 1 | 1.5% | 0.9% | 0.9% |
| 2 | 1.0% | 0.6% | 0.7% |
| 3 | 0.8% | 0.6% | 0.6% |
| 5 | 0.7% | 0.5% | 0.6% |

So HP helps, most of all with one or two clears, and here both weights do equally well. HP is close on these bosses, though. On others it is up to 7% off, and there half the weight is too much: with it Normal First Adversary stood at 54,230, above what three of five players had when they beat her. So since 2.7.0 every clear has a vote. The largest differences between the posted clears and the line are now Easy First Adversary (-2.9%), Normal Limbo (-2.1%) and Normal First Adversary (+1.8%).

**Older clears.** Before 18 June 2026 these bosses had about a third more HP and 30 minutes, so they asked for nearly the same damage per second as today. The scores of that time read higher, though: the older the clear, the more, by about 1.1% for each month before July 2026. The bosses that have a line from newer clears tell that share. An older clear becomes a score of today in three steps: today's HP and time, the heals and shields that a longer fight adds, and that share a month. The first step follows the score's own curve, which gets steeper above 60,000.

We tested it on the bosses whose line is known, each time without any line of that boss (all difficulties) and without its older clears. The comparison is with the newer clears alone. Up to version 2.1.11 it was with the middle of those and HP where a line rests on a few posted clears, which made both columns look better than they are (2.4% and 4.6%):

| Boss | Classes with an older clear | By older clears | By HP | Both |
|---|---|---|---|---|
| Hard Seren | 2 | -1.8% | -3.4% | -2.2% |
| Extreme Lotus | 4 | -3.5% | +5.7% | -1.4% |
| Easy Kalos | 1 | -4.8% | -6.4% | -5.1% |
| Normal Kalos | 2 | +0.6% | -8.5% | -1.4% |
| Chaos Kalos | 4 | +0.2% | -5.0% | -0.9% |
| Normal Limbo | 1 | -2.8% | -6.8% | -3.7% |
| Normal Malefic Star | 2 | +4.7% | +4.1% | +4.6% |
| Normal Kaling | 3 | +0.1% | +3.4% | +0.8% |
| Easy Kaling | 4 | +2.5% | +6.4% | +3.4% |
| Normal First Adversary | 4 | +5.7% | +0.5% | +4.5% |
| Easy First Adversary | 1 | -6.0% | -8.0% | -6.4% |
| Hard Lucid | 2 | -3.0% |  |  |
| Root mean square | | 3.6% | 5.7% | 3.6% |

Nine of these twelve lines rest on one to five posted clears, so part of that is their own error. Bosses with older clears and no newer ones follow the clears, with some of HP: 78% and 22%. The test cannot tell the best weight apart: anything from 65% to 100% for the clears gives 3.6 to 3.8%.

| Boss | By HP | By older clears | Line |
|---|---|---|---|
| Hard Will | 17,810 | Evan 17,220 | 17,350 |
| Hard Darknell | 19,730 | Evan 18,930, Ren 18,330 | 18,870 |
| Hard Verus Hilla | 20,640 | Evan 20,820, Ren 20,370, Lethe 20,490 | 20,580 |
| Chaos Guardian Angel Slime | 21,560 | Ren 22,590, Phantom 21,080 | 21,760 |
| Normal Baldrix | 105,130 | Ark 107,180 | 106,720 |

The Normal and Easy difficulties of the first four follow. What to keep in mind:

- The months are known from posts or from how old a video was said to be, so they can be off by a few weeks.
- Normal Kaling lost HP twice as well. In March 2026 her third phase lost 22% (the three helpers) and 36% (Kaling herself), 15% of the whole fight, then all of it 32% in June. Counted back that is 3,920T before both, and players wrote about 3,900T then. An Ark, a Phantom and an Evan with clears from before June are 2% below to 3% above her line.
- Easy Kaling lost HP twice: her third phase by 26% [on 19 March 2026](https://maplestory.nexon.com/News/Update/799), then everything by 32% in June. Her older clears are all from before both. Her posted clears are an Adele with 38,880 at the first try (October 2026), an Adele with 39,520 and damage to spare and a Lethe with 42,530 who took the whole 20 minutes (both July 2026). A Kain did it with 38,700, but that post itself says it came from an Ascent skill levelled far above what is usual at that score.
- The Lethe at Hard Verus Hilla is from after the change (21,000 in June 2026) and had a burst left. A burst left counts as one minute less used: bursts come every two minutes, and we take them to hold half of the damage.
- Between September and November 2026 scores did not drift: +0.07% a month in 326 Korean clears. So clears since July need no share. Korea's update of 17 December 2026 may have changed the scale again. A Hero beat Hard Verus Hilla with 18,700 two days later, and we do not use that one yet.
- Chaos Gloom stays on HP. A Ren cleared her with 22,400 in June 2025 (about 19,800 today), but others did it in the same weeks with less. So it only says that her line is not above that.
- The Slime's line by HP no longer follows his clears. His waves come after 90 seconds [since 17 July 2025](https://maplestory.nexon.com/news/update/777), he takes 85% of the damage and 110% for [15 seconds after a wave](https://www.inven.co.kr/board/maple/2304/44922). The one guess left is that bursts are kept for those seconds and hold half of the damage. His two classes are 7% apart, so this line is one of the less certain ones.
- For Hard Lucid we assume that her last phase lost as much HP as the rest. Sources disagree on that.
- Hard Black Mage is left out. He had 60 minutes then, and a Ren who had more than ten of them left reads about 10% above his line, which rests on newer clears at lower scores.
- Hard Baldrix rests on five clears. Three are from the real servers, September to November 2026: an Adele with 127,800, a Dual Blade with 129,590 and a Captain with 131,290. Two are from the test server in July: a Phantom's (131,730, without a new skill that the player puts at 2% final damage) and a Bishop's (133,310). Up to 2.6.0 there were only the last two, and the line was 2.8% higher.
- Two clears that nobody called the minimum say little, but do not disagree: a Ren at Easy First Adversary (38,000 in August 2025, about 34,300 today, line 35,580) and a Kain at Normal Baldrix (107,000 in June 2026, line 106,720). Easy First Adversary has two posted clears since June 2026. A third (35,409) was in practice mode and had a burst left, so it counts with the older clears, as one minute less used.
- Normal First Adversary is the least settled of the mixed lines. Her five new clears (51,840, 52,286, 52,784, 54,051 and 54,427) say 52,000, HP says 55,690, and older clears of an Ark (59,700 and 56,676), a Bow Master (62,051), a Ren (60,800 and 60,715) and a Demon Avenger (57,298) say 55,000 today. Left out are a Battle Mage's 63,600 (see the next point) and three solo clears that nobody called the minimum: 57,900, 64,743 and 65,900.
- Some players post the score that Maplescouter shows for one boss, for example "진 힐라 기준". That is not the general score, so we leave it out: 63,600 at Normal First Adversary, 19,795 at Hard Will, 19,900 at Hard Darknell and 23,200 at Hard Verus Hilla. Where a post only says HEXA we take it as the general score, which may be wrong now and then.
- A post that gives one character's score as the minimum counts as a solo clear, also where it does not say so.
- For Normal Kalos an Evan's clear of March 2025 counts, so we need to know that he did not lose HP before June 2026. We found no notice of that. Two clears of one class, an Ark's of January 2025 (55,935, too old to count) and of November 2025 (51,500), give 46,800 and 47,500 today, so if there was a change, it was small.
