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
| ATT 235 | all buffs of `data/form.json` with their `usual` level |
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

**Ignore Defense.** Combat Power says nothing about it, so the usual amount at that Combat Power counts: about 83% at 3 million, 91% at 10 million, 94% at 30 million. The largest misses are weak characters with less. Nine of 55 between 2 and 80 million had 63 to 77% where 81 to 94% is usual, and eight of them read 7 to 24% too high. Give your own `iedPct` next to `combatPower` and it counts instead: nine in ten of the 55 are then within 6.4% of the score from full stats, 10.6% without it. For strong characters it changes little, because nearly all have about the usual amount.

**Heroic worlds.** Combat Power has the final damage of a Heroic world in it, so it is not added again. The usual stats are from Korea, which has no such world, so they are read at the Combat Power without that part. The stat window does not show it, so with full stats it is added.

Up to version 2.5.0 it was added here too. Two things say that this was wrong. The [MapleStory Wiki](https://maplestorywiki.net/w/Combat_Power) names Heroic among the things that Combat Power counts. And seven Heroic characters whose players posted a score and a Combat Power, with the HEXA levels that are usual at that Combat Power:

| Class | Combat Power | Posted score | Ours | Ours, bonus added again |
| --- | ---: | ---: | ---: | ---: |
| Ice/Lightning | 739M | [117,400](https://www.youtube.com/watch?v=A9elWaNlzIc) | −2.7% | +7.5% |
| Bow Master | 587M | [105,200](https://www.youtube.com/watch?v=9XHGVIyFz28) | +0.9% | +13.1% |
| Night Lord | 530M | [106,356](https://www.youtube.com/watch?v=OXIWaXFb_cQ) | −4.6% | +8.0% |
| Night Lord | 466M | [100,000](https://www.youtube.com/watch?v=0XL4IcvNjFk) | −3.7% | +10.4% |
| Lynn | 236M | [70,159](https://www.youtube.com/watch?v=OYTFL0yX5-U) | −1.8% | +20.2% |
| Ice/Lightning | 157M | [62,733](https://www.youtube.com/watch?v=t-yJ2tIOwtc) | −13.3% | +7.6% |
| Illium | 33.6M | [27,162](https://www.youtube.com/watch?v=G17G-1npjbk) | −0.8% | +15.8% |
| **Middle** | | | **−2.7%** | **+10.4%** |

The first Night Lord's score is the one for Kaling. The second Ice/Lightning has no Genesis weapon. We do not know the real HEXA levels of any of them.

## 2. The form

An empty form is the usual setup. Everything here counts as the difference to it. The usual status damage, elemental resistance and cooldown are those of the middle one of 351 strong Korean characters.

| Option | Usual | What it does |
| --- | --- | --- |
| `buffs` | see `usual` in `data/form.json` | what each buff gives. Of the buffs with the same `oneOf` (the blessings and Honorable Elixir, for example) only one works at a time: naming one turns the usual one off, naming two is an error |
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

- `classes.<class>.hexa.cores` in `data/score.json` holds [`share`, `before`, `first`] for each core. `before` is what counts at level 0 already, from the skill that the core improves.
- `way` goes from 0 at level 0 to 1 at level 30: `first + (1 − first) × (level − 1) ÷ 29`. Three kinds of core have steps of their own. The boost cores: `boostWay`. Sol Hecate: `first × (280 + 20 × level) ÷ 300` up to level 29, because the last part of the skill only comes at 30. The Origin: that line times 0.951 below level 10, 0.954 below 20 and 0.971 below 30, because at 10 it ignores 20% more defence, at 20 it gets 20% boss damage, and at 30 it gets 30% of both.
- A core that a class does not have (`absent`) counts as maxed.
- **What a core is worth is measured,** by how much of the damage each skill deals. There are two sources, and for the same class they agree:
  - **NEXON's training room (연무장).** The [NEXON Open API](https://openapi.nexon.com/game/maplestory/?id=55) gives the result of a test of 5:40 by skill, with the levels of the cores. We read 194 tests of 126 characters from March to December 2026, and all of them count (48 classes). Where a core was not at 30, its skills are brought to level 30 by the growth below.
  - **The game's own battle analysis,** posted by players of 24 classes, nearly all with every core at 30: [Battle Mage](https://www.inven.co.kr/board/maple/2295/304965), [Blaster](https://www.inven.co.kr/board/maple/2294/463778), [Blaze Wizard](https://www.inven.co.kr/board/maple/2295/304525), [Dark Knight](https://www.inven.co.kr/board/maple/2294/463327), [Dawn Warrior](https://www.inven.co.kr/board/maple/2294/476712), [Demon Avenger](https://www.inven.co.kr/board/maple/2294/467026), [Demon Slayer](https://www.inven.co.kr/board/maple/2294/470325), [Dual Blade](https://www.inven.co.kr/board/maple/2297/311082), [Evan](https://www.inven.co.kr/board/maple/2295/303875), [Fire/Poison](https://www.inven.co.kr/board/maple/2295/303791), [Hoyoung](https://www.inven.co.kr/board/maple/2297/335593), Ice/Lightning ([1](https://www.inven.co.kr/board/maple/2295/288673), [2](https://www.inven.co.kr/board/maple/2295/303692)), [Kaiser](https://www.inven.co.kr/board/maple/2294/477175), [Lara](https://www.inven.co.kr/board/maple/2295/288381), [Luminous](https://www.inven.co.kr/board/maple/2295/304283), [Mechanic](https://www.inven.co.kr/board/maple/2298/234790), [Mihile](https://www.inven.co.kr/board/maple/2294/447759), [Night Lord](https://www.inven.co.kr/board/maple/2297/337816), [Pathfinder](https://www.inven.co.kr/board/maple/2296/188037), [Phantom](https://www.inven.co.kr/board/maple/2297/342191), [Ren](https://www.inven.co.kr/board/maple/2294/448991), [Shadower](https://www.inven.co.kr/board/maple/2297/335232), Wind Archer ([1](https://www.inven.co.kr/board/maple/2296/189389), [2](https://www.inven.co.kr/board/maple/2296/188137)), [Xenon](https://www.inven.co.kr/board/maple/2298/230633).
- **GMS has the skills from before Korea's update of 17 September 2026, so tests from before it count.** (Pictures from 10 September on are from the test server, which had it already.) The same player's shares moved by about 20% with that update, and by 6% between two tests before it. 90 players of 47 classes were tested before. Only for the Shadower every test is newer. It is brought back as far as the skill texts tell it (Origin, third skill, Sol Hecate), but its mastery and boost cores stay those of Korea today. A single core that the older tests do not show goes by newer ones too. Mihile's mastery cores hold other skills in GMS than in Korea today, and we count them as GMS has them.
- Every player counts once in a class, however many tests there are: 1 class has one, 8 two, 24 three, 12 four and 3 five. A class goes by its own tests in full. If they are newer than the update, it keeps 90% of its distance to the average of all 48 classes. Of the settings we tried, those foretold players who were left out best. We left out 73 players with GMS's skills, one at a time, and looked at how much their cores are worth next to each other: half came within 3.0% of what we said, nine in ten within 13%. With 2.28.0 that was 3.6% and 17% for 69 players.
- A skill that somebody did not use in the test, while others of the class did, says nothing about its core. One Bishop forgot a buff, and Mihile's Royal Guard is missing in the test since the update. The total of such a test is raised by what the skill does for the others. Hoyoung's clones hit harder during Clone Rampage, and only one test shows those hits by themselves (83% of what the clones do), so the other tests are split like that one.
- **An Ascent skill can be used [three times in a boss battle](https://maplestorywiki.net/w/HEXA_Matrix), and nothing brings a use back.** Up to August 2026 the tests of 5:40 show three casts, and the skill made about 9% of the damage there, 6% after NEXON [cut its damage by 30%](https://maplestory.nexon.com/News/Update/806) in June. In a fight of 20 minutes the same three casts are a little less than 2%. Since September the training room allows one cast in 5:40, which comes to about the same. GMS has the cut too: [6108% at level 30](https://maplestorywiki.net/w/Ultrasonic_Slash) for Hero, the number after it. That is what we count. Up to version 2.14.0 it was 7%, as if every fight took 5:40.
- **The Origin comes every 6 minutes:** once in a test of 5:40, four times in a fight of 20 minutes. So it counts 1.13 times what the test shows.
- **Growth.** At level 1 the hits of the Origin deal 52% of what they do at level 30, those of the Ascent 17%. That is the same for every class. The third skill is not: from 5% (Angelic Buster) to 85% (Erel Light), 28% for the only class without a text (Mo Xuan). On 18 players who had it at level 24 or lower our miss fell from 10% to 3% when each class got its own number. 18 mastery skills only exist with their core: at level 1 they deal 62% in the middle, from 28% to 73%, and each has its own number.
- Without a skill core all of its skill is gone. Without a boost core 37.5% of its skill is gone, because level 30 adds 60%. Without a mastery core the older skill comes back, and the skill texts say how strong that one is. A skill that only the core gives is gone. A mastery core that also raises another skill takes that part along: Dual Blade's second one adds 75 points to Phantom Blow's 485% and the fourth 72, so 75 of 632 parts of Phantom Blow go without the second. Once Phantom Blow's own core is at level 1, such points come on top and stay the same at every level of it. So they do not count for that core: it is worth what its own 485% grow by. Lara's bonuses are final damage, which grows with the skill, so hers count for both.
- **How strong the older skill is, and level 1.** NEXON's Korean skill texts say it: both skills, how often they hit, and the passives that make the older one stronger (often a skill does not say so itself: Evan's Dragon Breath adds 630 points to Dive of Earth). For most skills the older one does about half of what the new one does at level 30, and level 1 is a little stronger than the older one. A few were made anew: Night Lord's Four Seasons without its core does 12% of what it does at 30, Kain's Death Blessing 21%. We read the texts of 224 skills. For the first two cores, the 74 values added in 2.20.0 were worked out a second time without looking at the first result, and differences were settled from the text. Where the texts cover less than 60% of what one of the first two cores deals, the game data of GMS fills the gap (43 of 94 cores). It is less exact: for some skills it gives level 1 for all hits, but the growth for one hit. Where the texts leave it open, or show less than 42% without more hits, more objects or another cooldown to explain it, we take the usual value of the core. Nine skills that Korea changed in September 2026 go by GMS's numbers from [MapleStory Wiki](https://maplestorywiki.net/w/HEXA_Genesis).
- In the middle a class loses this much of its damage without the core: Origin 5.6%, Ascent 1.8%, third skill 2.8%, mastery 5.2 to 5.7% each, boost 2.2 to 2.8% each, Sol Hecate 6.5%, class branch 2.8%. The fit on real clears may move the measured numbers a little.
- **Classes differ a lot.** Bishop's first mastery core is worth 18.0%, Battle Mage's fourth one 1.2%.
- For some classes all cores together would be more than all of the damage. There the damage that is left without them is made smaller until it fits, most for Paladin and Lara.
- **Known limit:** a bonus to a HEXA skill does nothing while the core of that skill is at level 0. We count it all the same, so that the cores add up. That only matters if you level the second core first.
- **A skill that takes the place of another one counts with what it adds.** Aran's third skill replaces normal swings, so less than half of its damage is new. Kain's Death Blessing during the Origin and Dark Knight's third skill are like that too.
- **The third skill core counts as it is in GMS.** Korea made these skills stronger on 17 September 2026, and most of the tests with them are from after that. Here the texts say what changed, so all tests count. From the skill texts of both versions the GMS skill does 71% of the Korean one in the middle, from 34% (Dark Knight) to 111% (Paladin). The training room says the same: 21 characters were tested before the update and again after it, and before it the third skill made 72% of the share that it makes since. That will go once GMS has the update.
- Kanna, Hayato, Lynn and Mo Xuan get the average of the 48 classes. Their Origin and Ascent also follow GMS dummy tests of each class, and the first two mastery cores the skill texts, for Kanna all four. Sia Astelle and Erel Light are from their players' sheets, with the Origin and the Ascent brought to 20 minutes in the same way.
- **Sol Hecate counts as she is in GMS too.** Korea's update of 17 September 2026 left next to nothing of Styx, one of her skills. GMS [still has it](https://maplestorywiki.net/w/Sol_Hecate). 38 players were tested both before and after that day. Next to their other cores she did 1.43 times as much before. Up to version 2.15.1 we left Styx out for GMS as well.
- Sol Hecate starts lower than other cores: level 1 gives 31% of level 30. The branch core differs by class, as its older version works without it: from its text, for the classes whose text says it.
- **Cores that work through a buff.** A test shows how much a skill hits for, not what its buff does for the others. So we work that out from the skill text, second by second, with ten bursts of 24 seconds that hold 48% of the damage of a 20-minute fight. That is all of the core's worth for the first boost cores of Bishop, Mihile and Paladin, the third ones of Adele and Illium, and the branch cores of ten classes. For others it comes on top of their own hits: the first boost cores of Thunder Breaker, Zero and Mercedes, Xenon's second, the fourth ones of Lethe and Mihile, and mastery cores of Kain, Cadena and Mihile. Thunder Breaker's first boost core was worth 1.1% of the damage by its hits alone, and is worth 4.8% with its buff.
- **Three cores do nothing against a boss:** Hero's Worldreaver, Kinesis's Psychic Shockwave and Zero's third mastery core (Flash Assault). Their skills did no damage in 12 tests, and 19 of 24 strong players leave the core at level 2 or lower. Up to version 2.28.1 they counted like the average core.
- **What players level first says the same.** Who plays a class for years levels the cores first that are worth most. We compared our values with the levels of real characters, for 56 mastery cores and 179 boost cores of the same kind: the rank correlation is 0.74 and 0.91. For the boost cores it was 0.74 before we counted the buffs. (We found some of those cores by this comparison, so it is no blind test. The values come from the texts.)
- Some cores still have no number of their own. They count like the average of the other classes: the third skill cores of Lethe, Mercedes and Shadower, the branch cores of Buccaneer, Cannoneer, Corsair and Lethe, Night Walker's second and Wild Hunter's third boost core.
- **Placed skills count as they are in GMS.** Since the update of 17 September 2026 skills like Spider in Mirror [cannot be used at bosses in Korea](https://maplestory.nexon.com/News/Update/812) and give a small permanent bonus instead. Of our 104 tests from before that day 101 show Spider in Mirror, of the 90 since then none. So the boost cores that only raise such a skill (Cadena's third, Battle Mage's second) count for GMS as in the older tests.
- The picture of the Shadower leaves out skills below 1.2%. For two of them we put in a guess: Shadow Assault 0.6% and a part of Sol Hecate 0.65%.
- The branch core improves an older skill. What that skill did before comes from the texts of both versions: from nothing (Hoyoung, Lara, Ren, Night Lord, Shadower) to 66% of today's damage (Mihile). Ten classes were also tested before the core existed, and those tests agree. For Zero the text does not settle it, so 30% is a guess.

## 4. Damage to score

`damage = curve(score)`, solved for the score. `curve` is a cubic Hermite curve through the points `x`, `y` with the slopes `m`. Above its last point it goes on at the last growth rate.

There is a second curve, `bossPower`: how much boss damage a score stands for. It is a little steeper than the first one, because defence counts for less on a strong character. Everything that is real boss damage (class, attack speed, level, force) counts on it. Up to 2.7.0 it was steeper by another 0.07, because clears seemed to say so. With the lines of 2.8.0 that is gone: between the difficulties of nine bosses (23 lines) the clears and the dummy tests now agree within 0.02 ± 0.02.

Of the 304 clears behind the curve only 19 are below 60,000 and 2 below 45,000, so down there it rests on dummy tests.

**380% defence.** The step from 300% to 380% is worked out once, at your HEXA score:

```
damage against 380% = damage × max(0, 1 − 3.8 × defence left) ÷ defence part ÷ ratio at that score
```

`ratio` is what the usual character with that score has left. Maxed Sacred symbols add 20 to the damage %, for the bosses of their region. Without `maxedSymbols` it is on for all of them from 660 Sacred Force. It is never on for Extreme Lotus, which has no symbol. Baldrix and Jupiter have Grand Sacred symbols of their own, which a total of 660 does not show. If you know which symbols you have maxed, name their bosses in `maxedSymbols`.

## 5. Class and attack speed

`factor = class number × 1.045 × (1 + own gain) ^ ((attack speed − 10) ÷ 2)`, in `data/gms.json` (`bossDamage`). The own gain is that of the class from attack speed 8 to 10.

**Usual attack speed** (`usualAttackSpeed`). Decent Speed Infusion and the Extreme Green Potion give 1 each on top of the speed of weapon and skills, and so does the Attack Speed line of Inner Ability for the classes that take it ([Grandis Library](https://grandislibrary.com/content/attack-speed), with the class pages of v.269). Most classes reach 10 that way. Blaze Wizard, Bow Master, Corsair, Kaiser, Kanna, Lethe, Lynn, Pathfinder, Phantom and Wild Hunter reach 9, Evan 8. Enter your own if it differs.

With `awakenBug: true` Lynn counts with `lynnWithAwakenBug`, 14% more than without. That is the row of the same sheet in which she uses [Focus] Awaken on herself, which needs somebody else in the party.

**One burst at Hard Lucid.** Her last phase has a limit of 45 seconds, and she cannot be hurt in the first 5 ([wiki](https://maplestorywiki.net/w/Lucid/Monster)). What a class deals in a whole fight says little there. So at Hard Lucid, and nowhere else, the % is multiplied by the `burst` of your class (`data/gms.json`): the opening burst of 24 seconds and 16 seconds of the time between bursts, as a share of the whole run of 5:40, next to the median Korean class. All of it is from [Drogon's sheet](README.md#where-the-numbers-come-from).

<details>
<summary>The burst of 51 classes</summary>

| Burst | Classes |
| ---: | --- |
| 1.52 | Hayato |
| 1.24 | Kain |
| 1.19 | Kanna |
| 1.16 | Cadena |
| 1.14 | Bow Master |
| 1.12 | Demon Slayer |
| 1.07 | Aran, Luminous, Pathfinder, Phantom, Wild Hunter, Wind Archer |
| 1.06 | Ark, Night Lord, Ren |
| 1.05 | Erel Light |
| 1.04 | Dual Blade, Mihile |
| 1.03 | Kinesis |
| 1.02 | Hoyoung |
| 1.01 | Angelic Buster, Battle Mage, Night Walker |
| 1.00 | Adele, Dawn Warrior, Hero, Mercedes, Shade |
| 0.99 | Arch Mage (Ice, Lightning), Bishop |
| 0.98 | Thunder Breaker, Xenon |
| 0.97 | Cannoneer, Marksman, Sia Astelle |
| 0.96 | Arch Mage (Fire, Poison), Buccaneer, Demon Avenger, Illium |
| 0.95 | Blaze Wizard, Khali, Lara |
| 0.93 | Lynn |
| 0.91 | Mechanic |
| 0.89 | Paladin |
| 0.88 | Dark Knight, Mo Xuan |
| 0.87 | Shadower, Zero |
| 0.86 | Evan, Kaiser |

Nobody tested a Blaster, Corsair or Lethe. They count with 1.

</details>

Do clears agree? We have 18 solo clears of her by 15 of these classes, the older ones only where her last phase nearly ran out. How much damage they needed, counted for today, spreads by 25% with the class number alone and by 22% with the burst as well. Of random numbers in place of the bursts, 3 in 100 do as well. The clears would even like 1.6 times the difference (± 0.75), so we count it in full and not more. Two testers of one class differ by 3.5% in the middle.

Why only there? We asked the same of the 19 other bosses with 12 or more clears, each with a number of its own for how much the burst counts, where 1 is in full. All are between −0.2 and 0.3, and each is within twice its error of 0. In a fight of 20 minutes the class number is enough.

What the burst does not know: the tests are from characters with high HEXA levels. Whoever fights Hard Lucid with a score near her line probably has a lower Origin, so their burst holds a smaller part of their damage.

**The chance to skip a cooldown** (`cooldownSkipPct`) works on skills of 4th job and below and their HEXA versions, not on 5th job skills. The score does not know it. The class numbers come from clears of players who have what is usual for their class, so it only changes something if you enter a different chance:

`factor = 1 + share × ((100 − usual) ÷ (100 − yours) − 1)`, in `data/gms.json` (`cooldownSkip`)

| Class | Usual | Share | Only the 7.5% of the Legion Artifact | With 27.5% |
| --- | ---: | ---: | ---: | ---: |
| Cadena | 27.5% | 0.24 | −5.2% | usual |
| Khali | 27.5% | 0.22 | −4.8% | usual |
| Luminous | 27.5% | 0.19 | −4.1% | usual |
| Lethe | 27.5% | 0.19 | −4.1% | usual |
| Ark | 27.5% | 0.19 | −4.1% | usual |
| Kaiser | 27.5% | 0.16 | −3.5% | usual |
| Demon Avenger | 27.5% | 0.14 | −3.0% | usual |
| Corsair | 27.5% | 0.125 | −2.7% | usual |
| Pathfinder | 27.5% | 0.125 | −2.7% | usual |
| Phantom | 27.5% | 0.08 | −1.7% | usual |
| Adele | 17.5% | 0.07 | −0.8% | +1.0% |
| Dark Knight | 17.5% | 0.07 | −0.8% | +1.0% |
| Zero | 17.5% | 0.07 | −0.8% | +1.0% |
| Evan | 17.5% | 0.043 | −0.5% | +0.6% |

**The share is our estimate, nobody has measured it.** In 121 training room runs the skills were not used more often than their cooldown allows, but no skill was tested both ways within a class. So it lies between two limits, as their geometric mean:

- **At least what players give up for it.** We looked at the Inner Ability of 350 strong Korean characters. Nine classes put 20% skip first and 10% boss damage second, not the other way round. So the second 10% of skip is worth more than 10% boss damage, which is 1.47% damage for the middle one of them. The other five give up 21 ATT for the first 10%, which is 0.46%.
- **At most all of the damage from skills it works on,** by the training room. For classes that stop at 10%, at most the 1.47%.

The two limits are far apart for some: Khali without the line loses between 2.6% and 8.5%. In the other 34 Korean classes most players do not take the line, so the first 10% is worth less than 0.46% there and nothing is counted. For the six GMS-only classes there is no such data.

**Summon duration** is not counted. The skill texts say for only a few summons whether it makes them stay longer.

**Kanna's luck.** When one of her Shikigami uses a skill, the next one [has a chance to Resonate](https://maplestorywiki.net/w/Kanna/Skills) and then uses an Order skill for free. The game does not say how big the chance is, so the average can only come from tests. Her number is the average of three boss runs by one player. At the same score they lie about 3% around their middle. Three dummy runs in the second sheet lie about 1% around theirs, so over whole runs of 5 minutes 40 her luck mostly evens out, and over 20 minutes more so. A single burst is another matter: the two later bursts of one run were 318 and 576 trillion, 81% apart, where the middle of 59 runs of all classes is 7%. Skills that are only ready every second burst may be part of that.

**Where the class numbers come from.** Two things say how strong a class is at the same score: Drogon's boss tests in GMS, and solo clears. A class that beats bosses with a lower score than others is a stronger one. Since 2.8.0 both count, in the model of [section 7](#7-boss-lines):

- The tests were done at attack speed 10 and Korea plays at 8, so each class's own gain is taken out first. The tests agree better with the clears that way (correlation 0.86 instead of 0.78).
- Korea changed many classes on 17 September 2026, and GMS does not have that patch yet. So the clears before that day (394) set the numbers here. Of what a test says above or below the average, about two thirds hold. The rest does not show up in real fights.
- After the patch the classes in Korea are much closer together: only 22% of the old tests holds. The change from before to after in our clears agrees with [what players measured on the test server](https://www.inven.co.kr/board/maple/5974/7162098) (correlation 0.84). We checked that before the model knew the list, so it is a good sign that clears do show how strong a class is. Now the list ties the numbers before and after the patch together. That way the 626 newer clears also tell about the skills that GMS still has. The model finds the list to be about 2% off per class. When GMS gets the patch, we will switch to the newer numbers.
- Checked by leaving out a fifth of the clears at a time: half of those before the patch come within 3.3% of the damage with tests, clears and the list, 3.6% without the list, 4.8% with the tests as they are, and 5.6% with every class the same. With the classes of the list shuffled it is 3.6% too, so the gain comes from what the list says.
- Kanna, Hayato, Lynn, Mo Xuan, Sia Astelle and Erel Light have no Korean clears, so only their tests count. We let 43 Korean classes play that part, each against its own clears: a test taken as it is misses by 3.8%, one that counts two thirds by 2.9%. Strong classes test too strong (+8.7% in the tests, +5.7% in the clears) and weak ones too weak (−6.8% and −3.4%).
- So of the differences between those six only two thirds count. Their lead over the Korean classes counts in full, because all three sets of tests agree on it (14% on bosses, 12% in both sets of dummy runs). Now clears say so too: at five bosses, nine GMS solo clears of these classes needed 98% (± 6) of the class number we give them, next to 32 GMS clears of other classes. If the lead shrank like the differences do, that would be 95%, so this is a good sign and no proof. More clears settle it: [send one](../../issues/new/choose).
- 100% is the average Korean class now, not the median one. For the six classes above that alone makes 1.6% less.

**GMS next to Korea: 2% less for the same stats, the attack speed apart.** Solo clears of Extreme Lotus by the same class, from about the same months, that took nearly the whole time or were called the minimum. Both had the old HP and 30 minutes:

| Class | GMS | Korea | Damage for the same score |
| --- | --- | --- | ---: |
| Dawn Warrior | [92,800](https://www.youtube.com/watch?v=grzF3MC5n-E), September 2024 | 94,000 to 95,000, named in that video | 1.02 |
| Battle Mage | [90,096](https://www.youtube.com/watch?v=4veH3b9HUkI), September 2024 | 81,150, April 2025 | 0.96 |
| Zero | [75,000](https://www.youtube.com/watch?v=8LxLIJ_xxno), December 2024 | [83,000 in 28 minutes](https://www.inven.co.kr/board/maple/2294/381616), August 2024, and 72,000, April 2025 | 0.99 |
| Khali | [78,311](https://www.youtube.com/watch?v=SVDr5l4M22E), February 2025 | 76,400 and 79,835, April 2025 | 1.01 |
| Demon Avenger | [74,800](https://www.youtube.com/watch?v=WmD3ED2nmus), set out to match the Korean one | 74,986, named in that video | 0.96 |
| Paladin | [83,660](https://www.youtube.com/watch?v=_aTycjgLgEY), December 2025 | 79,886, April 2025 | 0.59 |

The Korean ones of April 2025 are from [a list of 41 classes](https://www.inven.co.kr/board/maple/5974/4849446). Between two days we count 1.67% of score a month, which is how fast the Korean minimums fell from summer 2024 to April 2025 (the middle of four classes, 1.4 to 2.1%). The middle of the six is 0.98. A dummy says 0.99: that is what [Korea's patch of September 2026](https://www.inven.co.kr/board/maple/5974/7162098), which GMS does not have, gave the average class. We use 0.98.

**Checked on GMS solo clears.** A player who won dealt at least the damage of the boss, so our % for that day should not be below 100. These are solo clears whose players posted their Maplescouter score. All are from before 11 November 2026, when GMS cut the bosses' HP and the time to 20 minutes (v.272), so they count with the HP and the 30 minutes of that day, and with what scores of that time read higher ([section 7](#7-boss-lines)): for Extreme Lotus 14% more score a year before July 2026, 30% more two years before, and what they fell between July and today:

| Class | Boss | Score | When | Our % | |
| --- | --- | ---: | --- | ---: | --- |
| Zero | Extreme Lotus | [75,000](https://www.youtube.com/watch?v=8LxLIJ_xxno) | December 2024 | **78%** | |
| Khali | Extreme Lotus | [78,311](https://www.youtube.com/watch?v=SVDr5l4M22E) | February 2025 | **96%** | |
| Battle Mage | Extreme Lotus | [90,096](https://www.youtube.com/watch?v=4veH3b9HUkI) | September 2024 | 109% | about 29:48 of 30:00 |
| Mo Xuan | Extreme Lotus | [76,000](https://www.youtube.com/watch?v=wZ7AZirMXOc) | September 2025 | 111% | |
| Dawn Warrior | Extreme Lotus | [92,800](https://www.youtube.com/watch?v=grzF3MC5n-E) | September 2024 | 117% | about 29:39 of 30:00 |
| Demon Avenger | Normal Kalos | [62,311](https://www.youtube.com/watch?v=vy6a9UubD4Y) | July 2025 | 123% | about 28:44 of 30:00 |
| Paladin | Extreme Lotus | [83,660](https://www.youtube.com/watch?v=_aTycjgLgEY) | December 2025 | 129% | called the minimum |
| Dark Knight | Normal Baldrix | [116,780](https://www.youtube.com/watch?v=gWxti6q8I0Y) | August 2026 | 144% | |
| Dark Knight | Chaos Kalos | [108,294](https://www.youtube.com/watch?v=AoTYceio9TM) | February 2026 | 129% | |
| Cadena | Extreme Lotus | [85,000](https://www.youtube.com/watch?v=BrGw81ZKqgA) | August 2025 | 140% | |
| Lynn | Extreme Lotus | [84,000](https://www.youtube.com/watch?v=YpErqg_CY1w) | February 2026 | 154% | |
| Shadower | Hard Seren | [58,700](https://www.youtube.com/watch?v=bbIezpanB6U) | September 2025 | 189% | 1 second left |

32 more, found on 28 December 2026, all in 30 minutes and with the old HP. The months are rough for most of them:

| Boss | Class, posted score, our % for that day |
| --- | --- |
| Hard Kaling, Destiny mission | Kanna [105,000](https://www.youtube.com/watch?v=lUjPqii7pXg) 94%, Hayato [105,411](https://www.youtube.com/watch?v=GA0UqJRwMPU) 94%, Bishop [112,600](https://www.youtube.com/watch?v=YdwyD5H9Jxg) 99%, Dawn Warrior [114,769](https://www.youtube.com/watch?v=6xDeoYOR2U4) 101%, Shadower [113,600](https://www.youtube.com/watch?v=wS5yzlHgMSk) 103%, Khali [110,500](https://www.youtube.com/watch?v=GQqJ9rd8m_4) 103%, Hoyoung [114,247](https://www.youtube.com/watch?v=716lDXH2r-0) 104%, Night Lord [114,200](https://www.youtube.com/watch?v=PhmZX4blqNc) 107%, Bishop [115,624](https://www.youtube.com/watch?v=NsxHUvJVhlM) 108%, Zero [113,000](https://www.youtube.com/watch?v=1Q80a6DdWds) 109%, Aran [113,900](https://www.youtube.com/watch?v=j1vxwAVwFaE) 111%, Shadower [114,600](https://www.youtube.com/watch?v=P9a7JG5UgAA) 112%, Dawn Warrior [116,619](https://www.youtube.com/watch?v=ClDLBdvwSHo) 113%, Marksman [117,600](https://www.youtube.com/watch?v=Onp_teRZYFI) 117%, Lynn [114,750](https://www.youtube.com/watch?v=vmhGHO8SOIE) 117%, Mercedes [114,900](https://www.youtube.com/watch?v=n96-X9vmVTg) 117%, Lynn [111,900](https://www.youtube.com/watch?v=-qQJeUXbmYE) (Awaken bug) 122%, Hero [117,271](https://www.youtube.com/watch?v=1XD7l5MIaso) 123%, Kanna [115,000](https://www.youtube.com/watch?v=ACsrHzDBPhY) 138% |
| Chaos Kalos, Destiny mission | Night Lord [102,800](https://www.youtube.com/watch?v=RrWZQWO9yX8) 113%, Mercedes [103,820](https://www.youtube.com/watch?v=yXIln_w2NeI) 123%, Erel Light [101,500](https://www.youtube.com/watch?v=aQA5NYXACMo) 128%, Phantom [109,436](https://www.youtube.com/watch?v=2hk3JU2QENA) 132%, Mercedes [108,125](https://www.youtube.com/watch?v=BjFk9ORkOkM) 134%, Mercedes [107,988](https://www.youtube.com/watch?v=qEPnbllgAeQ) 138%, Mercedes [109,580](https://www.youtube.com/watch?v=hj-OuQ3V8vI) 149%, Ice/Lightning [115,500](https://www.youtube.com/watch?v=qCb7CFeSgUY) 164% |
| Hard First Adversary | Erel Light [105,700](https://www.youtube.com/watch?v=zGfESFqZehA) 90%, Shadower [115,625](https://www.youtube.com/watch?v=sxQbUpMipdc) 107%, Night Lord [116,400](https://www.youtube.com/watch?v=bFY9EiBcO7s) 115% |
| Hard Malefic Star | Night Walker [124,099](https://www.youtube.com/watch?v=64IOtFjABmc) 132%, Shadower [124,504](https://www.youtube.com/watch?v=iuy84IxeIkA) 135% |

The Destiny mission of Hard Kaling gives 20% final damage, which is counted. We take it that GMS did not have [Korea's HP cut of March 2026](https://maplestory.nexon.com/News/Update/799) for her third phase yet. If it had, those would be higher.

Of all 44 clears 38 have 100% or more, the middle is 117%, and half lie between 108 and 132%. A single clear is off by about 11% either way, so the five with 90 to 99% are no surprise.

The Zero at Extreme Lotus is the lowest. Two Korean Zeros won with as little: 69,953 and 70,976 in April and May 2025, about 10% below the line for that time. We cannot say whether Zeros were stronger then than today's class number, or whether these three played very well. It is not that a class has bosses that suit it: in 852 newer Korean clears, a class that does well at one boss does no better there than at other bosses. So one number for each class is enough.

Three more solo clears took the whole time or were called the minimum, but show only a Combat Power. So their score is ours, with the HEXA levels that are usual at that Combat Power. The search did not say which world the Battle Mage is in, so there are two numbers:

| Class | Boss | Combat Power | When | Our %, Interactive | Heroic |
| --- | --- | ---: | --- | ---: | ---: |
| Kanna | Hard Bellona | [1.0B](https://www.youtube.com/watch?v=F_XDoGdvGu4) | December 2026 | | 121% |
| Battle Mage | Normal First Adversary | [191M](https://www.youtube.com/watch?v=AoPNlaUUBmI) | before November 2026 | 162% | 146% |
| Battle Mage | Normal Kalos | [174M](https://www.youtube.com/watch?v=kQHRMO5UDS0) | before November 2026 | 178% | 159% |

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

The line is the score that just clears the boss alone in its time limit, for the average class with the full level and force bonus. `clears` in `data/bosses.json` says how many solo clears stand behind it, `from` says it in words: `many clears` (25 and more), `clears` (5 to 24), `few clears` (1 to 4, together with HP), `older clears` and `HP`. `offPct` is the standard error of the line, in % of score.

**One model for all clears.** Since 18 June 2026 the bosses in Korea have less HP and 20 minutes. About 320 solo clears since then are from MapleBossLab, about 675 more from the class boards of Inven, where players write their score into the title, and about 45 from videos. For each of them:

```
damage of the score = line of the boss − strength of the class + time + world + damage to spare + luck
```

- **Line of the boss** and **strength of the class** (before and after Korea's patch of 17 September 2026) are what we want to know.
- **Damage to spare** is never below 0, because everybody here won. There are two kinds of clear: at the edge, with 2% to spare on average, and with plenty left, 14% on average. Among the clears that players posted about 7 in 100 are of the second kind, among those of MapleBossLab 30 in 100. That fits the clears much better than one kind for all, tested by hiding a tenth of them at a time.
- **Luck** is the rest: patterns, mistakes, typing errors, rounded scores. Every boss has its own: 3 to 6% of damage for most, 7% for Extreme Lotus, 9% for Normal Seren and Hard Verus Hilla, 11% for Hard Black Mage and Hard Lucid. So for a single clear no calculator can promise to be closer than that.
- **Time:** scores from before the patch read 4.5% (± 0.7%) more damage, and 1.5% (± 0.3%) more for every month before that.
- **World:** in Challenger worlds players needed 2.3% (± 1.1%) less damage than their score says. We do not know why. One guess: in the season since 17 December 2026 a skill of these worlds that is always on gives 5% shorter cooldowns and summons that last 10% longer ([notice](https://maplestory.nexon.com/news/update/819)), which the score does not show. Most of our clears are from the season before, and for that one we found no text of the skill. Most clears of the easier bosses are from there, so without this those lines would be too low.

The model is solved by drawing thousands of possible answers (Gibbs sampling), so every line comes with its own error. What else is known goes in as a first guess with an error: the boss's HP (12% of damage, or 4 to 5% once other difficulties of the boss have many clears), older clears (6 to 14%, the fewer classes the more, and beyond that where they disagree) and a player's list (9%). With many clears that hardly matters, with one or two it does.

**What it changed.** Up to 2.7.0 the lines of bosses with few clears were the lowest posted scores mixed with HP, whatever the class and the world. The lowest clears we have for some of them, with our line:

| Boss | Clears | Lowest score | Line |
| --- | ---: | ---: | ---: |
| Hard Will | 1 | [14,000](https://www.inven.co.kr/board/maple/2296/182333), Bow Master | 17,040 |
| Chaos Gloom | 1 | [15,300](https://www.youtube.com/watch?v=kZKauIWl-dc), Hero | 17,870 |
| Hard Darknell | 1 | [14,600](https://www.inven.co.kr/board/maple/2294/480515), Hero | 18,300 |
| Hard Verus Hilla | 4 | [18,121](https://www.inven.co.kr/board/maple/2295/296753), Lethe | 19,420 |
| Hard Lucid | 8 | [18,800](https://www.inven.co.kr/board/maple/2296/182443), Bow Master | 21,360 |
| Normal Seren | 5 | [23,800](https://www.inven.co.kr/board/maple/2294/480658), Hero | 26,530 |
| Easy Kalos | 7 | [29,206](https://www.inven.co.kr/board/maple/2298/223861), Corsair | 30,060 |
| Easy First Adversary | 16 | [33,529](https://www.inven.co.kr/board/maple/2298/223862), Corsair | 34,600 |
| Hard Seren | 17 | [37,105](https://www.inven.co.kr/board/maple/2295/313022), Kinesis | 38,060 |
| Easy Kaling | 15 | [38,703](https://www.youtube.com/watch?v=zymjfJ0F_D8), Kain | 40,120 |
| Easy Bellona | 15 | [41,721](https://www.inven.co.kr/board/maple/2297/334263), Cadena | 43,850 |
| Normal Kalos | 19 | [46,241](https://www.inven.co.kr/board/maple/2297/333692), Cadena | 47,810 |
| Normal Malefic Star | 19 | [68,391](https://www.inven.co.kr/board/maple/2295/308615), Lethe | 69,470 |
| Extreme Black Mage | 25 | [93,969](https://www.inven.co.kr/board/maple/2294/476235), Adele | 96,200 |
| Normal Limbo | 4 | [97,619](https://www.youtube.com/watch?v=30zVunQuq9Y), Ark | 99,640 |
| Hard Baldrix | 9 | [127,800](https://www.inven.co.kr/board/maple/2294/477486), Adele | 130,060 |

A strong class beats the line, and so does a Challenger world. That is why a line can be above the lowest clear.

**How far off.** For the eight bosses with 39 to 215 clears we hid all clears but a few, ten times with other clears each time. The line moved by:

| Clears left | Half within | Nine in ten within | Root mean square | Worst |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 0.8% | 3.3% | 1.6% | 3.3% |
| 1 | 0.7% | 2.3% | 1.6% | 8.1% |
| 2 | 0.7% | 1.9% | 1.1% | 3.1% |
| 4 | 0.5% | 2.3% | 1.2% | 4.8% |
| 8 | 0.4% | 1.1% | 0.6% | 1.3% |
| 16 | 0.2% | 0.7% | 0.4% | 2.0% |

The worst one is nearly always Extreme Lotus, where one clear says least. Without her the root mean square is 1.5, 1.2, 0.9, 0.8, 0.5 and 0.4%. Up to 2.27.0 this table was made with four draws a boss, which missed the rare bad ones.

**A blind test.** For 2.28.0 we worked out the 78 newest clears with the model as it was before it had seen them. Half came within 3.2% of the damage that it said, nine in ten within 10%. In score that is 0.9% and 3.7%, and 41 of the 78 are within 1%. On average they are 0.5% higher than the model says. That is as good as when we hide a tenth of the clears ourselves, ten times over, until all 916 with a known fight were hidden once: 3.6% and 10% of damage, 1.2% and 3.8% of score, in the middle right within 0.1% (2.31.0). Now the 78 are in the model too.

**HP.** A boss without clears gets the line that its HP asks for, divided by what full force gives (150% damage for Arcane Force, 110% against the Black Mage, 125% for Sacred Force, nothing for bosses without force), with what the fight adds: shields, heals, and phases in which you deal more or less damage. Then comes what other lines needed next to their HP. Bosses differ by about 11% of damage in that, difficulties of one boss only by about 3.5%. The model knows this and works out all 47 lines together, so each clear also tells about the other difficulties of its boss, by how sure it is. With each boss hidden, HP is 4.3% off on 23 lines. For the 23 lines with five or more clears we also hid all clears of the line itself, while the boss's other difficulties could help, and worked out the whole model again: half come within 0.8% of score, 17 within 1.5%, 22 within 3%, and Chaos Kalos is 3.2% off.

**Level and force.** The lines count both as full. For a clear we take what the 30 players nearest to that score in our data have of it. That is all of it everywhere except at Normal Jupiter: he is level 295, so only level 300 gets the full bonus. For the Black Mage full means 1,452 Arcane Force. 212 of 350 players have a second set of Hyper Stats saved that takes them there.

**Older clears.** Before 18 June 2026 the bosses had about half more HP and 30 minutes, so they asked for nearly the same damage per second as today. The scores of that time read higher: by the 4.5% and 1.5% a month from above, and the older the clear, the more. We have 442 such clears for 26 of the lines, back to May 2024, each with its time or called the minimum. The bosses with five or more newer clears tell how much higher they read before July 2026:

| Months before July 2026 | 6 | 12 | 18 | 24 |
| --- | ---: | ---: | ---: | ---: |
| Easy Kaling (40,120) | 9% | 18% | 28% | 38% |
| Extreme Lotus (64,750) | 7% | 14% | 22% | 30% |
| Chaos Kalos | 6% | 12% | 19% | 25% |

So it is more on easier bosses, and it went faster before November 2024. Below 40,000 we do not let it grow further, because nothing shows that it does. Up to 2.22.1 we had 54 clears and one share for all, 0.9% a month.

Four lines rest on older clears, the list below and HP: the Chaos Slime (12 classes), Normal Verus Hilla (8), Hard Damien (5) and Hard Lotus (5). Hard Darknell (20 classes), Chaos Gloom (13) and Hard Will (10) rest on the same and on one newer clear each. Hard Will's is from two days after the change, with a rounded score. For the other bosses with fewer than five newer clears they are a first guess. Each class counts once, and the middle one decides. On 14 bosses with five or more newer clears, each time without any line of that boss, older clears were 1.8% off, HP 4.8% and both together 1.7%. One class alone is 5.2% off. Hard Lucid is not among them: her last phase is one burst, and the Ascent core, which goes into it, got much stronger in June and September 2026. Her eight older clears would say 20,300 to 24,350, her eight newer ones say 21,360.

**Classes that disagree count less.** We drew three to five classes at random from the bosses whose line is known. Where the classes disagreed most, their middle one missed by 8 to 10% of damage, where they agreed best by 5 to 7%. So since 2.25.0 a boss counts by the spread of its own older clears, with the usual spread as two more classes. That matters for Hard Damien (12,550, 13,150, 13,980, 14,020 and 17,690) and Hard Lotus (5,740, 8,570, 10,820, 11,550 and 13,260): both lines, 13,050 and 12,360, stay close to what HP says, 12,390 and 12,410.

**Hard Lucid's first two phases.** They hold most of her HP and are an ordinary fight, like the easier versions, which nobody posts scores for. Seven older clears by seven classes say when the last phase began, or how long the whole fight took ([one](https://www.inven.co.kr/board/maple/2294/405885), [two](https://www.inven.co.kr/board/maple/2297/307977), [three](https://www.inven.co.kr/board/maple/2295/266069), [four](https://www.inven.co.kr/board/maple/2294/420288), [five](https://www.inven.co.kr/board/maple/2294/416280), [six](https://www.inven.co.kr/board/maple/2294/402537), [seven](https://www.inven.co.kr/board/maple/2296/162671)). In 20 minutes these phases alone would ask for 15,790 by the middle one of them, 16,360 by HP and 15,960 by both. They have no line of their own, but Easy and Normal Lucid go by them, which brought their ± from about 5% down to 3.3%.

**A list from 2024.** At the end of July 2024 a Night Lord wrote down [the lowest score that clears each boss](https://www.inven.co.kr/board/maple/2297/281715), from own clears and those of three others. We take eleven bosses from it. Class and age are the same for the whole list, so the bosses with a line of their own tell how much higher it reads, and only what is left counts. On the six of them with five or more newer clears, each time without any line of that boss, the list was 3.9% off and HP 5.4%.

Up to 2.29.0 the list counted about as much as all older clears of a boss together. But it is one player's word, and at two bosses it stands alone. At Chaos Gloom it says 15,900, the older clears of 13 classes 18,750 in the middle and HP 19,260. At the Chaos Slime it says 19,180, 12 classes 21,670 and HP 21,370. So since 2.30.0 it counts like one more class, and the lines went from 17,690 and 20,570 to 18,860 and 21,370. In 2.31.0 one newer clear brought Chaos Gloom down again, to 17,870. The six bosses with newer clears do not prove that this is better. We drew one, two, three, five and eight of their older classes at random, and also took all. The lines then missed by 2.3, 2.5, 2.0, 1.6, 1.3 and 1.7%, and by 2.4, 2.2, 2.1, 1.9, 1.6 and 1.5% the old way. We chose it because one player should not outweigh a dozen.

What to keep in mind:

- **The scale is not independent.** The players read their score on Maplescouter, and many try a boss once it shows them 100%. A class that is stronger than its score says then wins with more to spare, so the clears may show the differences between classes a little too small.
- **Wrong scores happen.** The 25 archived clears of Hard Kaling had scores of 97,700 to 107,500, but NEXON's saved characters had gear for about 12% more. They needed 21% less damage than all other clears of her, which no class explains. The score was fitted without them from the start, the lines since 2.9.0. Without them the clears also agree better with two lists that the model does not know or only starts from: the dummy tests of the patch and the GMS boss tests.
- We read the titles of the posts and opened the ones that decide a line. Some titles that look like a clear were a failed or unfinished run. Those are out, and so are practice mode and parties where the post says so. 16 failed runs that ended with 5% or less of the HP left are in, each as a win over that much less HP. Next to lines from the clears alone they lie 2.8% above, a posted clear 2.7%, so counting them the same way is fair. Two clears are from Korea's test server in July 2026 (Extreme Black Mage and Hard Baldrix).
- Some players post the score that Maplescouter shows for one boss, for example "진 힐라 기준". That is not the general score, so we leave it out. Where a post only says HEXA we take it as the general score, which may be wrong now and then.
- The Destiny mission of Hard Kaling gives 20% final damage, which is counted back. The Destiny missions of Seren and the First Adversary and the Union Champion bosses have rules of their own. They tell about the classes, not about a line here.
- Hard Lucid's last phase is one burst of 45 seconds, so her line says nothing about other fights, and theirs nothing about hers. Her line is for a class with the median burst: the clears count with the [burst of their class](#5-class-and-attack-speed) taken out.
- The Slime's waves come after 90 seconds [since 17 July 2025](https://maplestory.nexon.com/news/update/777), he takes 85% of the damage and 110% for [15 seconds after a wave](https://www.inven.co.kr/board/maple/2304/44922). The one guess left is that bursts are kept for those seconds. What bursts hold is measured: ten of 24 seconds in 20 minutes are 48% of the damage for the middle one of 51 classes in Drogon's dummy runs, and 40 to 54% for nine in ten.
