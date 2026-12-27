// The same made-up character as a Kanna and as a Bishop. Run it with: npm run example
import { calculate, MAXED } from '../formula.mjs';

const character = {
  level: 285, arcaneForce: 1350, sacredForce: 660,
  hexa: { ...MAXED, third: 10, mastery3: 20, mastery4: 15, boost3: 10, boost4: 10, jobBranch: 0 },
  stats: {
    main: { base: 6200, pct: 610, flat: 27000 }, second: { base: 3100, pct: 120, flat: 600 },
    attack: 3650, attackPct: 111, damagePct: 85, bossDamagePct: 460, critDamagePct: 105, critRatePct: 100, iedPct: 96,
  },
};

for (const [classId, name] of [['kanna', 'Kanna'], ['bishop', 'Bishop']]) {
  const result = calculate(classId, character);
  console.log(`\n${name}: HEXA score ${Math.round(result.hexaScore).toLocaleString('en-US')}, Normal ${Math.round(result.normalScore).toLocaleString('en-US')}, class damage ${(result.classFactor * 100).toFixed(1)}%`);
  console.table(Object.fromEntries(result.bosses.filter((b) => b.percent > 40 && b.percent < 400).map((b) =>
    [b.name, { 'as the average class': `${b.asAverageClass.toFixed(1)}%`, 'in GMS': `${b.percent.toFixed(1)}%` }])));
}
