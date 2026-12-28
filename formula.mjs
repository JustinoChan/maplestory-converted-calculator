// A damage score and boss clear % for every MapleStory class in GMS.
// The README explains each step and where every number comes from. No packages, Node 20 or newer.
import { readFileSync } from 'node:fs';

const load = (name) => JSON.parse(readFileSync(new URL(`./data/${name}.json`, import.meta.url), 'utf8'));
const SCORE = load('score');          // one number per class, its HEXA cores, and the curves between damage and score
const GMS = load('gms');              // class damage and attack speed in GMS tests, and what Combat Power is worth
const FORM = load('form');            // what the score adds to your stats: buffs, links, rings
export const BOSSES = load('bosses'); // level, defence and force of each boss, and `line`, the score that just clears it alone (`from`: what it rests on)

export const CLASS_IDS = Object.keys(SCORE.classes);
/** HEXA core slots, each at level 0 to 30. */
export const CORES = ['origin', 'ascent', 'third', 'mastery1', 'mastery2', 'mastery3', 'mastery4', 'boost1', 'boost2', 'boost3', 'boost4', 'solHecate', 'jobBranch'];
export const MAXED = Object.fromEntries(CORES.map((core) => [core, 30]));
/** Buffs of the form with what they give: `usual` is what counts when you do not say otherwise. */
export const BUFFS = FORM.buffs;
/** Links that only work in a fight, so no stat window shows them. */
export const FIGHT_LINKS = Object.keys(FORM.links);

const clamp = (x, low, high) => Math.min(high, Math.max(low, x));
const classOf = (id) => {
  const c = SCORE.classes[id];
  if (!c) throw new Error(`Unknown class "${id}". Known: ${CLASS_IDS.join(', ')}`);
  return c;
};

// ---------------------------------------------------------------- 0. the form: buffs, guild skills, links, rings

/**
 * What your form changes next to the usual one. The class numbers already hold a full set, so an empty form changes nothing.
 * @param {object} form `buffs` (levels by id, 0 = off, see BUFFS), `guild` (`boss`, `damage`, `crit`, `ignoreDefence`: levels 0 to 15),
 *   `missingLinks` (of FIGHT_LINKS; the own link of a class is never missing), `restraintRing` and `continuousRing` (levels 0 to 6, default 5), `oneHanded`, `destinyStage2`,
 *   `elementIgnorePct` (default 5), `statusDamagePct` (default 14), `cooldownPct` (default 6)
 * @param {object} s the character's stats, which decide the better one of two low rings
 */
export function formChange(classId, form = {}, s) {
  const sum = { stat: 0, hp: 0, attack: 0, attackPct: 0, damagePct: 0, critDamagePct: 0, defenceLeft: 1, finalDamage: 1 };
  const add = (gain, times) => {
    for (const [key, value] of Object.entries(gain)) {
      if (key === 'ignoreDefencePct') sum.defenceLeft *= (1 - value / 100) ** times; else sum[key] += value * times;
    }
  };
  for (const group of new Set(BUFFS.flatMap((buff) => buff.oneOf ?? []))) {
    const named = BUFFS.filter((buff) => buff.oneOf === group && form.buffs?.[buff.id] > 0);
    if (named.length > 1) throw new Error(`Only one of these works at a time: ${named.map((buff) => buff.id).join(', ')}`);
  }
  for (const buff of BUFFS) {
    // The own link of a class is always on for it and in its number already, so only a lower level changes something.
    const own = buff.ownLinkOf === classId, usual = own ? buff.max : buff.usual;
    // Only one buff of a group works at a time, so naming one turns the usual one off.
    const replaced = buff.oneOf && BUFFS.some((other) => other.oneOf === buff.oneOf && form.buffs?.[other.id] > 0);
    const level = own ? form.buffs?.[buff.id] || buff.max : form.buffs?.[buff.id] ?? (replaced ? 0 : buff.usual);
    const more = clamp(Math.round(level), own ? 1 : 0, buff.max) - usual;
    if (more) add(buff.byClass?.[classId] ?? buff.gain, more);
  }
  for (const link of new Set(form.missingLinks)) {
    if (!FORM.links[link]) throw new Error(`Unknown link "${link}". Known: ${FIGHT_LINKS.join(', ')}`);
    add(FORM.links[link].byClass?.[classId] ?? FORM.links[link].gain, -1);
  }
  const missing = (skill) => 2 * (15 - clamp(form.guild?.[skill] ?? 15, 0, 15)); // guild skills give 2% a level
  sum.damagePct -= missing('boss') + missing('damage');
  sum.critDamagePct -= missing('crit');
  sum.defenceLeft *= (70 + missing('ignoreDefence')) / 70;
  sum.attackPct += form.destinyStage2 ? FORM.destinyAttackPct.byClass?.[classId] ?? FORM.destinyAttackPct.gain : 0;
  sum.damagePct += Math.min(22, form.statusDamagePct ?? 14) - 14;

  const { restraint, continuous, bothFrom } = FORM.rings;
  let [r, c] = [form.restraintRing ?? 5, form.continuousRing ?? 5].map((level) => clamp(Math.round(level), 0, 6));
  sum.attackPct -= restraint[classId][5] + continuous[5][0]; // the class numbers hold both rings at level 5
  sum.damagePct -= continuous[5][1];
  if (Math.max(r, c) < bothFrom) { // two rings below level 4 cannot be worn together, so the better one counts
    const own = classOf(classId);
    const attack = 100 + s.attackPct + own.attackPct + sum.attackPct;
    const damage = 100 + s.damagePct + s.bossDamagePct + SCORE.added.damage + sum.damagePct;
    if ((attack + restraint[classId][r]) * damage > (attack + continuous[c][0]) * (damage + continuous[c][1])) c = 0; else r = 0;
  }
  sum.attackPct += restraint[classId][r] + continuous[c][0];
  sum.damagePct += continuous[c][1];

  sum.finalDamage *= (1 + clamp(form.elementIgnorePct ?? 5, 0, 5) / 100) / 1.05;
  sum.finalDamage *= (1 + 0.003 * clamp(form.cooldownPct ?? 6, 0, 6)) / 1.018; // our estimate, nobody has measured it
  if (form.oneHanded) sum.finalDamage *= FORM.oneHanded[classId] ?? 1;
  return sum;
}

// ---------------------------------------------------------------- 1. stats -> damage

/** What is left at least of the damage against 300% defence, so that a character with little Ignore Defense has a score too. */
const LEAST = 0.21;

/** Value of the three stats. HP counts for Demon Avenger, all three stats in full for Xenon. */
function statValue(c, s, own) {
  const total = (stat, added) => ((stat?.base ?? 0) + added) * (1 + (stat?.pct ?? 0) / 100) + (stat?.flat ?? 0);
  const main = total(s.main, SCORE.added.stat + (c.stats === 'demon-avenger' ? own.hp : own.stat));
  const second = total(s.second, SCORE.added.stat + own.stat);
  const third = total(s.third, SCORE.added.stat + own.stat); // only counts for the classes below that have one
  if (c.stats === 'xenon') return 4 * (main + second + third);
  if (c.stats === 'demon-avenger') {
    const pure = Math.min(s.pureHp || 545 + 90 * s.level, main);
    return Math.floor(pure / 3.5) + 0.8 * Math.floor((main - pure) / 3.5) + second;
  }
  return 4 * main + second + (c.stats === 'dual-secondary' ? third : 0);
}

/** Damage % (with boss damage) and the part of a boss's defence that is left, with buffs and class skills added. */
const buffed = (s, own) => ({
  damage: 100 + s.damagePct + s.bossDamagePct + SCORE.added.damage + own.damagePct,
  left: Math.max(0, 1 - s.iedPct / 100) * SCORE.added.defenceLeft * own.defenceLeft,
});

const heroicDamage = (level) => 1 + (level >= 250 ? 45 : level >= 200 ? 35 : level >= 150 ? 25 : level >= 100 ? 20 : 15) / 100;

/** Damage against 300% defence with every HEXA core at 30. */
export function damageFromStats(classId, s, form) {
  const c = classOf(classId);
  const own = formChange(classId, form, s);
  const { damage, left } = buffed(s, own);
  const attack = (s.attack + SCORE.added.attack + own.attack) * (1 + (s.attackPct + c.attackPct + own.attackPct) / 100);
  const crit = 135 + s.critDamagePct + SCORE.added.critDamage + own.critDamagePct + (c.critDamagePerRate ?? 0) * (s.critRatePct ?? 100);
  return own.finalDamage * (c.k / 100) * statValue(c, s, own) * attack * (damage / 100) * (crit / 100) * Math.max(LEAST, 1 - 3 * left)
    * (s.liberated === false ? 1 / 1.1 : 1) * (s.heroic ? heroicDamage(s.level) : 1);
}

/** A line through [x, y] points on a log scale of x. */
function onLogLine(xs, ys, x) {
  const next = xs.findIndex((at) => at > x);
  if (next <= 0) return ys[next < 0 ? ys.length - 1 : 0];
  const part = Math.log(x / xs[next - 1]) / Math.log(xs[next] / xs[next - 1]);
  return ys[next - 1] + (ys[next] - ys[next - 1]) * part;
}

/** The stats that usually go with a Combat Power. Main stat only matters for what a buff adds to it. */
function usualStats(classId, combatPower, level) {
  const { points, mainStat, hp, ...lines } = GMS.combatPower;
  const at = (name) => onLogLine(points, lines[name], combatPower);
  return {
    level, main: classOf(classId).stats === 'demon-avenger' ? hp : mainStat, attack: at('attack'), attackPct: at('attackPct'),
    damagePct: at('damagePct'), bossDamagePct: 0, critDamagePct: at('critDamagePct'), critRatePct: 100, iedPct: 100 - at('defenceLeftPct'),
  };
}

/**
 * The same damage from Combat Power alone (unbuffed, in boss gear), for a character with the usual stats at that Combat Power. In-game Combat Power
 * has the final damage of a Heroic world in it. The usual stats are from Korea, so they go with the Combat Power without that part. Combat Power says
 * nothing about Ignore Defense, so give `iedPct` if you know it: it counts instead of the usual one.
 */
export function damageFromCombatPower(classId, combatPower, { heroic = false, level = 280, form, iedPct } = {}) {
  classOf(classId);
  const { points, lnDamage } = GMS.combatPower;
  const plain = combatPower / (heroic ? heroicDamage(level) : 1);
  const usual = usualStats(classId, plain, level);
  const own = damageFromStats(classId, { ...usual, iedPct: iedPct ?? usual.iedPct }, form) / damageFromStats(classId, usual);
  return combatPower * Math.exp(onLogLine(points, lnDamage[classId], plain)) * own;
}

// ---------------------------------------------------------------- 2. HEXA levels -> share of the full damage

/** How far a core is between what it does at level 0 and at 30. `first` is where level 1 puts it. The boost cores, Sol Hecate and the Origin have steps of their own. */
function coreWay(core, level, first) {
  if (level <= 0) return 0;
  if (core.startsWith('boost')) return SCORE.boostWay[level];
  // Sol Hecate: 280% and 20% more a level, and the last part of the skill only at 30.
  if (core === 'solHecate' && level < 30) return (first * (280 + 20 * level)) / 300;
  // The Origin also gets ignored defence and boss damage, at 10, 20 and 30.
  const steps = core === 'origin' ? (level < 10 ? 0.951 : level < 20 ? 0.954 : level < 30 ? 0.971 : 1) : 1;
  return steps * (first + ((1 - first) * (level - 1)) / 29);
}

/** HEXA damage as a share of that with every core at 30. A core that a class does not have counts as maxed. */
export function hexaShare(classId, levels) {
  for (const core of Object.keys(levels ?? {})) if (!CORES.includes(core)) throw new Error(`Unknown core "${core}". Known: ${CORES.join(', ')}`);
  const { rest, cores, absent } = classOf(classId).hexa;
  let [now, full] = [rest, rest];
  for (const [core, [share, before, first]] of Object.entries(cores)) {
    const level = absent?.includes(core) ? 30 : clamp(Math.floor(levels?.[core] ?? 0), 0, 30);
    now += share * (before + (1 - before) * coreWay(core, level, first));
    full += share;
  }
  return now / full;
}

// ---------------------------------------------------------------- 3. damage <-> score

/** A cubic Hermite curve through knots x with values y and slopes m, going on at its last growth rate. */
function curveAt({ x, y, m }, at) {
  const last = x.length - 1;
  const s = Math.max(0, at);
  if (s >= x[last]) return y[last] * Math.exp(((s - x[last]) * m[last]) / y[last]);
  let i = 0;
  while (s > x[i + 1]) i++;
  const h = x[i + 1] - x[i];
  const t = (s - x[i]) / h;
  return (2 * t ** 3 - 3 * t ** 2 + 1) * y[i] + (t ** 3 - 2 * t ** 2 + t) * h * m[i] + (-2 * t ** 3 + 3 * t ** 2) * y[i + 1] + (t ** 3 - t ** 2) * h * m[i + 1];
}

/** Straight lines through [x, y] points, held at both ends. */
function onLine(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [[x0, y0], [x1, y1]] = [points[i - 1], points[i]];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return points.at(-1)[1];
}

/** The score of a damage, on the way up (`curve`: what stats and cores give) or on that of real boss damage (`bossPower`). */
export function scoreOfDamage(damage, curve = SCORE.curve) {
  if (!(damage > 0)) return 0;
  let [low, high] = [0, 5_000_000];
  for (let i = 0; i < 64; i++) {
    const mid = (low + high) / 2;
    if (curveAt(curve, mid) < damage) low = mid; else high = mid;
  }
  return (low + high) / 2;
}

// ---------------------------------------------------------------- 4. the second score, against 380% defence

/** What the damage against 300% defence is multiplied by, next to what the average player with that score has left of a 380% one. */
function against380(score, { damage, left }, maxedSymbols) {
  const { ratio, symbolDamagePct } = SCORE.defence380;
  return (Math.max(0, 1 - 3.8 * left) / Math.max(LEAST, 1 - 3 * left)) * (maxedSymbols ? 1 + symbolDamagePct / damage : 1) / onLine(ratio, score);
}

// ---------------------------------------------------------------- 5. what the score leaves out: class and attack speed in GMS

/**
 * Damage of a class in GMS next to the average Korean class (attack speed 8) with the same score. 1.33 is 33% more.
 * `awakenBug`: a Lynn who uses [Focus] Awaken on herself, a bug that needs somebody else in the party. Does nothing for other classes.
 * `cooldownSkipPct`: your chance to skip a cooldown. Without it the usual one of the class counts. Our estimate, see DETAILS.md.
 * `attackSpeed`: without it the one that the class reaches with its usual setup, 10 for most.
 */
export function classFactor(classId, attackSpeed = GMS.usualAttackSpeed[classId] ?? 10, { awakenBug = false, cooldownSkipPct } = {}) {
  classOf(classId);
  const { bossDamage, attackSpeedPct, averageAttackSpeedPct, lynnWithAwakenBug, cooldownSkip } = GMS;
  const own = 1 + (attackSpeedPct[classId] ?? averageAttackSpeedPct) / 100; // what 10 gives next to 8
  const tested = classId === 'lynn' && awakenBug ? lynnWithAwakenBug : (bossDamage[classId] ?? 1);
  const skip = cooldownSkipPct === undefined ? undefined : cooldownSkip.byClass[classId];
  const skipped = skip ? 1 + skip.share * ((100 - skip.usual) / (100 - clamp(cooldownSkipPct, 0, cooldownSkip.most)) - 1) : 1;
  return tested * (1 + averageAttackSpeedPct / 100) * own ** ((clamp(attackSpeed, 8, 10) - 10) / 2) * skipped;
}

/** What a class deals in a fight that one burst decides (Hard Lucid's last phase) next to what its class factor says. 1 at every other boss, and for a class without a test. */
export function burstFactor(classId, bossId, difficulty) {
  classOf(classId);
  return GMS.burst.bosses.includes(`${bossId}:${difficulty}`) ? (GMS.burst.byClass[classId] ?? 1) : 1;
}

// ---------------------------------------------------------------- 6. the boss %

/** Final damage from the level difference. */
export function levelDamage(level, bossLevel) {
  const d = Math.trunc(level - bossLevel);
  if (d >= 5) return 1.2;
  if (d >= 0) return 1 + (10 + 2 * d) / 100;
  if (d >= -4) return { [-1]: 1.0584, [-2]: 1.007, [-3]: 0.9672, [-4]: 0.918 }[d];
  return d >= -40 ? Math.max(0, 1 + Math.ceil(2.5 * d) / 100) : 0;
}

/** Final damage from Arcane or Sacred Force. */
export function forceDamage({ type, req }, arcane, sacred) {
  if (type === 'arcane' && req > 0) {
    const part = arcane / req;
    return [[1.5, 1.5], [1.3, 1.3], [1.1, 1.1], [1, 1], [0.7, 0.8], [0.5, 0.7], [0.3, 0.6], [0.1, 0.3]].find(([from]) => part >= from)?.[1] ?? 0.1;
  }
  if (type === 'sacred' && req > 0) {
    const over = sacred - req;
    return over >= 0 ? Math.min(1.25, 1 + Math.floor(over / 2) * 0.01) : 1 - Math.min(0.95, -over * 0.01);
  }
  return 1;
}

/**
 * Everything at once.
 * @param {string} classId one of CLASS_IDS
 * @param {object} character `level`, `arcaneForce`, `sacredForce`, `hexa` (levels by CORES, default none), `attackSpeed` (8 to 10, default: what the class reaches with the usual setup),
 *   `classDamagePct` (your own figure instead of the tested one, 0 = like the average Korean class), `heroic`,
 *   `awakenBug` (Lynn: she uses [Focus] Awaken on herself in a party, default false),
 *   `cooldownSkipPct` (chance to skip a cooldown, 27.5 at most; without it the usual one of your class counts),
 *   `liberated` (a Genesis or Destiny weapon, default: from level 265, hardly anyone has it before),
 *   `maxedSymbols` (the +20% damage of maxed Sacred symbols on bosses with 380% defence. Default: from 660 Sacred Force.
 *   Or the ids of the bosses whose symbol you have maxed, such as ['seren', 'kalos']),
 *   `form` (your buffs, guild skills, links and rings, see formChange), and either `stats` (see the README) or `combatPower`,
 *   with `iedPct` next to it if you know it
 */
export function calculate(classId, character) {
  const { level, arcaneForce = 0, sacredForce = 0, hexa = {}, attackSpeed, classDamagePct, awakenBug, cooldownSkipPct, liberated = level >= 265, heroic, form, stats, combatPower, iedPct } = character;
  const { maxedSymbols = sacredForce >= SCORE.defence380.symbolsFrom } = character;
  classOf(classId);
  const known = iedPct === undefined ? {} : { iedPct };
  const needed = stats ? { level, ...Object.fromEntries(['attack', 'attackPct', 'damagePct', 'bossDamagePct', 'critDamagePct', 'iedPct'].map((key) => [key, stats[key]])) } : { level, combatPower, ...known };
  for (const [key, value] of Object.entries(needed)) if (!Number.isFinite(value)) throw new Error(`"${key}" is missing or not a number`);
  const entered = stats && { ...stats, level, liberated, heroic };
  const full = entered ? damageFromStats(classId, entered, form) : damageFromCombatPower(classId, combatPower, { heroic, level, form, iedPct });
  const own = entered ?? { ...usualStats(classId, combatPower / (heroic ? heroicDamage(level) : 1), level), ...known };
  const seen = buffed(own, formChange(classId, form, own));

  const now = full * hexaShare(classId, hexa);
  const hexaScore = scoreOfDamage(now);
  const [without, withSymbols] = [false, true].map((on) => scoreOfDamage(now * against380(hexaScore, seen, on)));
  const symbolsAt = (boss) => (Array.isArray(maxedSymbols) ? maxedSymbols.includes(boss.id) : maxedSymbols);
  const factor = classDamagePct === undefined ? classFactor(classId, attackSpeed, { awakenBug, cooldownSkipPct }) : 1 + classDamagePct / 100;

  // Everything that multiplies the real damage counts on the curve of boss damage.
  const percent = (boss) => {
    const score = boss.defence < 380 ? hexaScore : symbolsAt(boss) && boss.force.type === 'sacred' ? withSymbols : without; // Extreme Lotus has no symbol
    const lost = (levelDamage(level, boss.level) / 1.2) * (forceDamage(boss.force, arcaneForce, sacredForce) / boss.force.counted);
    return (100 * curveAt(SCORE.bossPower, score) * lost) / curveAt(SCORE.bossPower, boss.line);
  };
  return {
    normalScore: scoreOfDamage(full),
    hexaScore,
    hexaScore380: maxedSymbols === true ? withSymbols : without,
    classFactor: factor,
    // `percent` has your class and attack speed in it, and at Hard Lucid the burst of your class. `asAverageClass` counts you like the average Korean class at attack speed 8.
    bosses: BOSSES.map((boss) => ({
      id: boss.id, difficulty: boss.difficulty, name: boss.name, party: boss.party, from: boss.from, percent: factor * burstFactor(classId, boss.id, boss.difficulty) * percent(boss), asAverageClass: percent(boss),
    })),
  };
}
