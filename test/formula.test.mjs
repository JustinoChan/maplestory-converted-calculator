import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BOSSES, BUFFS, burstFactor, calculate, CLASS_IDS, classFactor, CORES, damageFromCombatPower, damageFromStats, FIGHT_LINKS, forceDamage, formChange, hexaShare, levelDamage, MAXED, scoreOfDamage } from '../formula.mjs';

const stats = {
  main: { base: 6200, pct: 610, flat: 27000 }, second: { base: 3100, pct: 120, flat: 600 }, third: { base: 3100, pct: 120 },
  attack: 3650, attackPct: 111, damagePct: 85, bossDamagePct: 460, critDamagePct: 105, critRatePct: 100, iedPct: 96,
};
const character = { level: 285, arcaneForce: 1350, sacredForce: 660, stats };
const boss = (result, id, difficulty) => result.bosses.find((b) => b.id === id && b.difficulty === difficulty);

test('all 54 classes give a score and a % for every boss, from stats and from Combat Power', () => {
  assert.equal(CLASS_IDS.length, 54);
  for (const id of CLASS_IDS) for (const input of [character, { ...character, stats: undefined, combatPower: 250_000_000 }]) {
    const r = calculate(id, input);
    assert.ok(r.normalScore > 20_000 && r.normalScore < 110_000, `${id} ${r.normalScore}`);
    assert.ok(r.hexaScore > 0 && r.hexaScore < r.normalScore, id);
    assert.equal(r.bosses.length, BOSSES.length);
    for (const b of r.bosses) assert.ok(Number.isFinite(b.percent) && b.percent >= 0, `${id} ${b.name}`);
  }
});

test('every HEXA core at 30 is the full damage, and no level makes it less', () => {
  for (const id of CLASS_IDS) {
    assert.ok(Math.abs(hexaShare(id, MAXED) - 1) < 1e-9, id);
    for (const core of CORES) {
      let before = hexaShare(id, {});
      for (let level = 1; level <= 30; level++) {
        const now = hexaShare(id, { [core]: level });
        assert.ok(now >= before - 1e-12, `${id} ${core} ${level}`);
        before = now;
      }
    }
  }
});

test('a boss reads 100% exactly at its line', () => {
  // Counted as the average class, a character whose score is the line, 5 levels above the boss and with full force, reads 100%.
  const line = BOSSES.find((b) => b.id === 'black-mage' && b.difficulty === 'hard');
  let [low, high] = [1e6, 1e10];
  for (let i = 0; i < 80; i++) {
    const mid = Math.sqrt(low * high);
    if (calculate('bishop', { level: 299, arcaneForce: 1500, combatPower: mid }).hexaScore < line.line) low = mid; else high = mid;
  }
  assert.ok(Math.abs(boss(calculate('bishop', { level: 299, arcaneForce: 1500, combatPower: low }), 'black-mage', 'hard').asAverageClass - 100) < 0.01);
});

test('a Kanna deals about a quarter more than her score says, whatever her attack speed', () => {
  for (const speed of [8, 9, 10]) assert.equal(classFactor('kanna', speed).toFixed(2), '1.25');
  assert.ok(classFactor('hero', 10) > classFactor('hero', 8) * 1.1);
  const r = calculate('kanna', character);
  assert.ok(boss(r, 'kalos', 'chaos').percent > boss(r, 'kalos', 'chaos').asAverageClass * 1.25);
  const own = calculate('kanna', { ...character, classDamagePct: 15 });
  assert.equal(own.classFactor, 1.15);
});

test('the burst of a class counts at Hard Lucid and nowhere else', () => {
  for (const [id, stronger] of [['kanna', true], ['bow-master', true], ['kaiser', false], ['shadower', false]]) {
    const r = calculate(id, character);
    const times = (b) => b.percent / b.asAverageClass / r.classFactor;
    assert.equal(times(boss(r, 'lucid', 'hard')) > 1.1, stronger, id);
    assert.equal(times(boss(r, 'lucid', 'hard')) < 0.9, !stronger, id);
    for (const b of r.bosses) if (b.id !== 'lucid' || b.difficulty !== 'hard') assert.ok(Math.abs(times(b) - 1) < 1e-9, `${id} ${b.name}`);
  }
  assert.equal(burstFactor('corsair', 'lucid', 'hard'), 1); // nobody tested one
});

test('Lynn with the Awaken bug is stronger on bosses, with the same score', () => {
  const [without, bug] = [false, true].map((awakenBug) => calculate('lynn', { ...character, awakenBug }));
  assert.equal(bug.hexaScore, without.hexaScore);
  assert.equal((bug.classFactor / without.classFactor).toFixed(3), '1.137');
  assert.ok(boss(bug, 'kalos', 'chaos').percent > boss(without, 'kalos', 'chaos').percent * 1.1);
  assert.equal(boss(bug, 'kalos', 'chaos').asAverageClass, boss(without, 'kalos', 'chaos').asAverageClass);
  assert.equal(calculate('lynn', character).classFactor, without.classFactor); // off without being asked for
  assert.equal(classFactor('hero', 10, { awakenBug: true }), classFactor('hero'));
});

test('the Honorable Elixir takes the place of the Blessing of the 275 and gives a little more', () => {
  const score = (buffs) => calculate('hero', { ...character, form: { buffs } }).hexaScore;
  assert.ok(score({ blessing275: 1 }) > score({}));
  assert.ok(score({ honorable: 1 }) > score({ blessing275: 1 }));
  assert.equal(score({ honorable: 1 }), score({ blessing300: 1 }));
  assert.equal(score({ honorable: 0 }), score({}));
});

test('level and force', () => {
  assert.deepEqual([5, 0, -1, -10, -41].map((d) => levelDamage(280 + d, 280)), [1.2, 1.1, 1.0584, 0.75, 0]);
  assert.equal(forceDamage({ type: 'arcane', req: 1000 }, 1500, 0), 1.5);
  assert.equal(forceDamage({ type: 'sacred', req: 300 }, 0, 350), 1.25);
  assert.equal(forceDamage({ type: 'sacred', req: 300 }, 0, 290), 0.9);
});

test('more damage is a higher score, and an unknown class says so', () => {
  const damage = damageFromStats('hero', { ...stats, level: 285 });
  assert.ok(scoreOfDamage(damage * 1.01) > scoreOfDamage(damage));
  assert.throws(() => calculate('kana', character), /Unknown class/);
  assert.throws(() => calculate('kanna', { ...character, hexa: { hecate: 30 } }), /Unknown core/);
});

test('an empty form changes nothing, and everything taken away costs damage', () => {
  const off = {
    buffs: Object.fromEntries(BUFFS.map((buff) => [buff.id, 0])), guild: { boss: 0, damage: 0, crit: 0, ignoreDefence: 0 },
    missingLinks: FIGHT_LINKS, restraintRing: 0, continuousRing: 0, elementIgnorePct: 0, statusDamagePct: 0, cooldownPct: 0,
  };
  // The stats above are no HP of a Demon Avenger.
  const inputs = (id) => [...(id === 'demon-avenger' ? [] : [character]), { ...character, stats: undefined, combatPower: 250_000_000 }];
  for (const id of CLASS_IDS) for (const input of inputs(id)) {
    const usual = calculate(id, input).normalScore;
    assert.equal(calculate(id, { ...input, form: {} }).normalScore, usual, id);
    const without = calculate(id, { ...input, form: off }).normalScore;
    assert.ok(without > usual * 0.4 && without < usual * 0.92, `${id} ${without} / ${usual}`);
  }
});

test('known answers: a change of the formula that moves these has to be meant', () => {
  const known = [['hero', 83026, 68108, 42.93, 46.55], ['bishop', 80335, 64942, 38.25, 38.54], ['xenon', 78427, 61666, 33.74, 38.33], ['kanna', 81884, 65952, 39.71, 49.74], ['lynn', 81078, 64987, 38.31, 42.29]];
  for (const [id, normal, hexa, asAverageClass, percent] of known) {
    const r = calculate(id, { ...character, hexa: { origin: 30, ascent: 20, mastery1: 30, boost1: 15 } });
    const kalos = boss(r, 'kalos', 'chaos');
    assert.deepEqual([Math.round(r.normalScore), Math.round(r.hexaScore), Number(kalos.asAverageClass.toFixed(2)), Number(kalos.percent.toFixed(2))], [normal, hexa, asAverageClass, percent], id);
  }
});

test('a buff counts for what it gives', () => {
  const { attackPct, damagePct, critDamagePct } = formChange('hero', { buffs: { sayram: 0 } });
  assert.deepEqual([attackPct, damagePct, critDamagePct], [-10, -10, -8]);
  assert.equal(formChange('hero', { buffs: { vip: 0 } }).defenceLeft.toFixed(4), (1 / 0.85).toFixed(4));
  assert.equal(formChange('hero', { guild: { boss: 10 } }).damagePct, -10);
});

test('of two boss rings below level 4 the one that gives this character more counts', () => {
  for (const id of CLASS_IDS) for (const [attackPct, bossDamagePct] of [[0, 600], [40, 200], [111, 460], [150, 0]]) for (const [r, c] of [[1, 3], [2, 2], [3, 1], [3, 3]]) {
    const at = (restraintRing, continuousRing) => damageFromStats(id, { ...stats, level: 285, attackPct, bossDamagePct }, { restraintRing, continuousRing });
    assert.ok(Math.abs(at(r, c) / Math.max(at(r, 0), at(0, c)) - 1) < 1e-12, `${id} ${r} ${c}`);
  }
});

test('odd inputs do not give odd numbers', () => {
  const normal = (own, form) => calculate('hero', { ...character, form, stats: { ...stats, ...own } }).normalScore;
  assert.equal(normal({ iedPct: 101 }), normal({ iedPct: 100 }));
  assert.equal(normal({}, { missingLinks: ['explorer-mage', 'explorer-mage'] }), normal({}, { missingLinks: ['explorer-mage'] }));
  assert.equal(normal({}, { buffs: { blueStar: 1 } }), normal({}, { buffs: { blueStar: 1, tempering: 0 } })); // one of a group at a time
  const score = (id, form) => calculate(id, { ...character, form, stats }).normalScore; // the own link of a class is always on for it
  assert.equal(score('bishop', { missingLinks: ['explorer-mage'] }), score('bishop'));
  assert.ok(score('hero', { missingLinks: ['explorer-mage'] }) < score('hero'));
  assert.equal(score('mo-xuan', { buffs: { moXuan: 3 } }), score('mo-xuan'));
  assert.ok(score('mo-xuan', { buffs: { moXuan: 1 } }) < score('mo-xuan') && score('hero', { buffs: { moXuan: 1 } }) > score('hero'));
  const bowMaster = (critRatePct) => calculate('bow-master', { ...character, stats: { ...stats, critRatePct } }).normalScore;
  assert.equal(bowMaster(undefined), bowMaster(100));
  const weak = calculate('hero', { ...character, stats: { ...stats, iedPct: 35 } });
  assert.equal(boss(weak, 'seren', 'normal').percent, 0); // nothing gets through 380% defence
  assert.ok(weak.normalScore > 0); // but there is a score
  assert.equal(levelDamage(282.5, 285), levelDamage(283, 285));
  assert.equal(classFactor('hero', 11), classFactor('hero', 10));
  assert.throws(() => normal({ bossDamagePct: undefined }), /"bossDamagePct" is missing/);
  assert.throws(() => calculate('hero', { combatPower: 250_000_000 }), /"level" is missing/);
  assert.throws(() => normal({}, { missingLinks: ['mo-xuan'] }), /Unknown link/);
  assert.throws(() => normal({}, { buffs: { honorable: 1, blessing300: 1 } }), /Only one of/);
});

test('the +20% of a maxed Sacred symbol can be on for single bosses', () => {
  const at = (maxedSymbols) => calculate('hero', { ...character, hexa: MAXED, maxedSymbols });
  const [on, off, one] = [at(true), at(false), at(['seren'])];
  assert.equal(boss(one, 'seren', 'hard').percent, boss(on, 'seren', 'hard').percent);
  assert.equal(boss(one, 'kalos', 'chaos').percent, boss(off, 'kalos', 'chaos').percent);
  assert.ok(boss(on, 'kalos', 'chaos').percent > boss(off, 'kalos', 'chaos').percent);
  // Extreme Lotus has 380% defence but no symbol.
  assert.equal(boss(on, 'lotus', 'extreme').percent, boss(off, 'lotus', 'extreme').percent);
});

test('Ignore Defense can stand next to Combat Power', () => {
  const at = (iedPct) => damageFromCombatPower('hero', 2e7, { level: 270, iedPct });
  const full = (iedPct) => damageFromStats('hero', { ...character.stats, level: 270, iedPct });
  assert.ok(Math.abs(at(75) / at(92) / (full(75) / full(92)) - 1) < 1e-9);
  const score = (iedPct) => calculate('hero', { level: 270, combatPower: 2e7, iedPct }).hexaScore;
  assert.ok(score(75) < score() && score() < score(97));
  assert.throws(() => score(NaN), /"iedPct" is missing/);
});

test('the chance to skip a cooldown changes the boss % of classes that take it, and never the score', () => {
  const character = { level: 285, arcaneForce: 1350, sacredForce: 700, combatPower: 5e8, hexa: MAXED };
  const [usual, same, without] = [undefined, 27.5, 7.5].map((cooldownSkipPct) => calculate('khali', { ...character, cooldownSkipPct }));
  assert.equal(same.classFactor, usual.classFactor);
  assert.equal(without.hexaScore, usual.hexaScore);
  assert.equal((without.bosses[0].percent / usual.bosses[0].percent).toFixed(3), '0.952');
  assert.equal(classFactor('khali', 10, { cooldownSkipPct: 90 }), classFactor('khali'));
  for (const id of ['hero', 'kanna']) assert.equal(classFactor(id, 10, { cooldownSkipPct: 0 }), classFactor(id));
});
