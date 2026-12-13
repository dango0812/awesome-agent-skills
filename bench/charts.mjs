// Draws the README charts from kept results: checks passed against tokens spent, the checks where the setups differ,
// checks passed by area, and cost and time per task.
// Usage: node bench/charts.mjs base=<stamp>+<stamp> superpowers=<stamp> v2.1.0=<stamp>+<stamp>
// Each pair names the setup and the results in bench/evidence whose rows of that setup to use, joined with +.
// For base and superpowers the rows of that mode are used, for a version the rows of the skills mode.
// Give versions oldest first. The bar charts show only the newest version; the first chart joins all versions with a line.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DOCS = join(HERE, '..', 'docs');
const FONT = "font-family='-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif'";
const STYLE = {
  base: { name: 'Claude Code alone', color: '#8b95a1' },
  superpowers: { name: 'obra/superpowers', color: '#d97706' },
};
const style = (k) => STYLE[k] || { name: 'awesome-agent-skills ' + k, color: '#3182f6' };
const AREAS = [['code', 'Code'], ['documents', 'Documents'], ['writing', 'Writing'], ['data', 'Data'], ['marketing', 'Marketing'], ['large', 'Larger work']];

const picks = {};
for (const pair of process.argv.slice(2)) {
  const [setup, stamp] = pair.split('=');
  const mode = setup === 'base' || setup === 'superpowers' ? setup : 'skills';
  picks[setup] = stamp.split('+').flatMap((one) => JSON.parse(readFileSync(join(HERE, 'evidence', one, 'results.json'), 'utf8')).rows.filter((r) => r.mode === mode && !r.failed));
}
const all = Object.keys(picks);
const versions = all.filter((k) => !STYLE[k]);
const setups = all.filter((k) => STYLE[k] || k === versions.at(-1));
const TASKS = new Set(Object.values(picks).flat().map((r) => r.task)).size;
const pct = (rows) => (rows.length ? (100 * rows.reduce((a, r) => a + r.passed, 0)) / rows.reduce((a, r) => a + r.total, 0) : 0);
const checks = (rows) => rows.reduce((a, r) => a + r.total, 0);
const missed = (rows) => checks(rows) - rows.reduce((a, r) => a + r.passed, 0);
const avg = (rows, k) => rows.reduce((a, r) => a + r[k], 0) / (rows.length || 1);
const legend = (y) => setups.map((k, i) => { const x = 32 + i * 250; return `<rect x='${x}' y='${y}' width='12' height='12' rx='3' fill='${style(k).color}'/><text x='${x + 20}' y='${y + 11}' font-size='13' fill='#191f28'>${style(k).name}</text>`; }).join('');
const bar = (x, y0, h, w, color, tip) => `<path d='M${x} ${y0}V${y0 - h + 4}Q${x} ${y0 - h} ${x + 4} ${y0 - h}H${x + w - 4}Q${x + w} ${y0 - h} ${x + w} ${y0 - h + 4}V${y0}Z' fill='${color}'><title>${tip}</title></path>`;

// Checks passed by area. The scale starts at 50 so the gaps that matter stay visible; the axis says so.
const areaChart = () => {
  const W = 1040, H = 380, left = 56, top = 120, plot = 190, floor = 50;
  const y = (v) => top + plot - ((Math.max(v, floor) - floor) / (100 - floor)) * plot;
  const groupW = (W - left - 24) / AREAS.length, barW = 34, gap = 6;
  const out = [`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}' ${FONT}>`, `<rect width='${W}' height='${H}' fill='#ffffff'/>`,
    `<text x='32' y='40' font-size='18' font-weight='700' fill='#191f28'>Checks passed on ${TASKS} everyday tasks, by area</text>`,
    `<text x='32' y='64' font-size='13' fill='#4e5968'>Two runs per task and setup. Each check is a yes or no that a script decides.</text>`, legend(82)];
  for (const v of [50, 75, 100]) out.push(`<line x1='${left}' x2='${W - 24}' y1='${y(v)}' y2='${y(v)}' stroke='#e5e8eb'/><text x='${left - 10}' y='${y(v) + 4}' font-size='12' fill='#8b95a1' text-anchor='end'>${v}%</text>`);
  AREAS.forEach(([id, label], ai) => {
    const total = setups.length * barW + (setups.length - 1) * gap, x0 = left + ai * groupW + (groupW - total) / 2;
    setups.forEach((k, si) => {
      const v = pct(picks[k].filter((r) => r.area === id)), x = x0 + si * (barW + gap);
      out.push(bar(x, y(floor), y(floor) - y(v), barW, style(k).color, `${style(k).name}: ${v.toFixed(0)}%`));
      out.push(`<text x='${x + barW / 2}' y='${y(v) - 7}' font-size='12' font-weight='700' fill='#191f28' text-anchor='middle'>${v.toFixed(0)}</text>`);
    });
    out.push(`<text x='${left + ai * groupW + groupW / 2}' y='${y(floor) + 26}' font-size='14' font-weight='600' fill='#191f28' text-anchor='middle'>${label}</text>`);
  });
  out.push(`<text x='32' y='${H - 18}' font-size='12' fill='#8b95a1'>All ${TASKS} tasks: ${setups.map((k) => style(k).name + ' ' + pct(picks[k]).toFixed(0) + '%').join(', ')}.</text>`, '</svg>');
  return out.join('\n') + '\n';
};

// Cost and time per task, as two rows of horizontal bars.
const costChart = () => {
  const W = 1040, rowH = 30, left = 220;
  const blocks = [['Cost per task', (rows) => avg(rows, 'cost'), (v) => '$' + v.toFixed(2)], ['Time per task', (rows) => avg(rows, 'seconds'), (v) => Math.round(v) + ' s'], ['Tokens per task', (rows) => avg(rows, 'input') + avg(rows, 'output'), (v) => Math.round(v / 1000) + 'k']];
  const H = 96 + blocks.length * (setups.length * rowH + 44);
  const out = [`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}' ${FONT}>`, `<rect width='${W}' height='${H}' fill='#ffffff'/>`,
    `<text x='32' y='40' font-size='18' font-weight='700' fill='#191f28'>What each setup spends on the same ${TASKS} tasks</text>`,
    `<text x='32' y='64' font-size='13' fill='#4e5968'>Averages per run. Cost and tokens as Claude Code reports them.</text>`];
  let yy = 96;
  for (const [title, get, show] of blocks) {
    out.push(`<text x='32' y='${yy + 14}' font-size='14' font-weight='700' fill='#191f28'>${title}</text>`);
    yy += 26;
    const values = setups.map((k) => get(picks[k])), max = Math.max(...values);
    setups.forEach((k, i) => {
      const w = ((W - left - 120) * values[i]) / max;
      out.push(`<text x='32' y='${yy + 15}' font-size='13' fill='#333d4b'>${style(k).name}</text>`);
      out.push(`<rect x='${left}' y='${yy + 2}' width='${Math.max(w, 2)}' height='18' rx='4' fill='${style(k).color}'><title>${style(k).name}: ${show(values[i])}</title></rect>`);
      out.push(`<text x='${left + w + 8}' y='${yy + 16}' font-size='13' font-weight='700' fill='#191f28'>${show(values[i])}</text>`);
      yy += rowH;
    });
    yy += 18;
  }
  out.push('</svg>');
  return out.join('\n') + '\n';
};

// Checks passed against tokens per task, one dot per setup. Versions of this set are joined in release order.
const tradeoffChart = () => {
  const W = 1040, H = 460, left = 96, right = 220, top = 96, plot = 280;
  const tokens = (k) => avg(picks[k], 'input') + avg(picks[k], 'output');
  const xMax = Math.ceil(Math.max(...all.map(tokens)) / 100000) * 100000, yMin = 85, yMax = 100;
  const x = (v) => left + (v / xMax) * (W - left - right), y = (v) => top + plot - ((v - yMin) / (yMax - yMin)) * plot;
  const out = [`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}' ${FONT}>`, `<rect width='${W}' height='${H}' fill='#ffffff'/>`,
    `<text x='32' y='40' font-size='18' font-weight='700' fill='#191f28'>Checks passed against tokens spent, ${TASKS} everyday tasks</text>`,
    `<text x='32' y='64' font-size='13' fill='#4e5968'>Higher is more correct, further left spends fewer tokens. Tokens count the conversation read again on every turn, mostly from cache.</text>`];
  for (const v of [85, 90, 95, 100]) out.push(`<line x1='${left}' x2='${W - right + 40}' y1='${y(v)}' y2='${y(v)}' stroke='#e5e8eb'/><text x='${left - 10}' y='${y(v) + 4}' font-size='12' fill='#8b95a1' text-anchor='end'>${v}%</text>`);
  for (let v = 0; v <= xMax; v += 100000) out.push(`<text x='${x(v)}' y='${top + plot + 22}' font-size='12' fill='#8b95a1' text-anchor='middle'>${v / 1000}k</text>`);
  out.push(`<line x1='${left}' x2='${W - right + 40}' y1='${top + plot}' y2='${top + plot}' stroke='#8b95a1'/>`,
    `<text x='${(left + W - right) / 2}' y='${top + plot + 50}' font-size='13' fill='#4e5968' text-anchor='middle'>Tokens per task</text>`,
    `<text transform='translate(36 ${top + plot / 2}) rotate(-90)' font-size='13' fill='#4e5968' text-anchor='middle'>Checks passed</text>`);
  if (versions.length > 1) out.push(`<polyline points='${versions.map((k) => x(tokens(k)) + ',' + y(pct(picks[k]))).join(' ')}' fill='none' stroke='#3182f6' stroke-width='2'/>`);
  for (const k of all) {
    const px = x(tokens(k)), py = y(pct(picks[k])), old = versions.includes(k) && k !== versions.at(-1);
    const color = old ? '#9ec5fb' : style(k).color;
    out.push(`<circle cx='${px}' cy='${py}' r='7' fill='${color}' stroke='#ffffff' stroke-width='2'><title>${style(k).name}: ${pct(picks[k]).toFixed(1)}%, ${Math.round(tokens(k) / 1000)}k tokens</title></circle>`);
    // The label goes right of the dot, or left when another dot or the version line sits on its right.
    const vi = versions.indexOf(k), lineRight = vi >= 0 && [versions[vi - 1], versions[vi + 1]].some((o) => o && tokens(o) > tokens(k));
    const left = lineRight || all.some((o) => o !== k && Math.abs(y(pct(picks[o])) - py) < 20 && x(tokens(o)) > px && x(tokens(o)) - px < 300);
    const tx = left ? px - 14 : px + 14, anchor = left ? 'end' : 'start';
    out.push(`<text x='${tx}' y='${py - 2}' font-size='13' font-weight='700' fill='#191f28' text-anchor='${anchor}'>${style(k).name}</text>`, `<text x='${tx}' y='${py + 15}' font-size='13' fill='#4e5968' text-anchor='${anchor}'>${missed(picks[k])} of ${checks(picks[k])} checks missed, ${Math.round(tokens(k) / 1000)}k tokens</text>`);
  }
  out.push('</svg>');
  return out.join('\n') + '\n';
};

// Every check that some setup missed, with how many runs of each setup passed it. Checks all setups passed are left out.
const TASK = { feature: 'slugify in slug.js', spec: 'parseDuration in duration.js', pivot: 'sales.xlsx', boardpack: 'Q4 board pack', review: 'Code review', word: 'proposal.docx', slides: 'q3-review.pptx', excel: 'budget.xlsx', email: 'Email to Dana', fourbugs: 'Four failing tests' };
const diffTable = () => {
  const keys = [...new Map(setups.flatMap((k) => picks[k].flatMap((r) => r.checks.map(([c]) => [r.task + '|' + c, [r.task, c]])))).values()];
  const runs = (k, task, c) => picks[k].filter((r) => r.task === task).map((r) => r.checks.find(([x]) => x === c)?.[1] === true);
  const rows = keys.filter(([t, c]) => setups.some((k) => runs(k, t, c).some((ok) => !ok)));
  const W = 1040, left = 32, labelW = 430, colW = (W - left - labelW - 24) / setups.length, top = 128, rowH = 40;
  const H = top + rows.length * rowH + 64;
  const out = [`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}' ${FONT}>`, `<rect width='${W}' height='${H}' fill='#ffffff'/>`,
    `<text x='32' y='40' font-size='18' font-weight='700' fill='#191f28'>Where the results differ</text>`,
    `<text x='32' y='64' font-size='13' fill='#4e5968'>Every check that a setup missed in any run. A filled dot is a run that passed, an open dot a run that missed.</text>`];
  setups.forEach((k, i) => out.push(`<text x='${left + labelW + i * colW + colW / 2}' y='${top - 20}' font-size='13' font-weight='700' fill='#191f28' text-anchor='middle'>${style(k).name}</text>`));
  rows.forEach(([t, c], ri) => {
    const y = top + ri * rowH;
    out.push(`<line x1='${left}' x2='${W - 24}' y1='${y}' y2='${y}' stroke='#e5e8eb'/>`,
      `<text x='${left}' y='${y + 25}' font-size='13' fill='#191f28'><tspan font-weight='700'>${TASK[t] || t}</tspan><tspan fill='#4e5968'>  ${c}</tspan></text>`);
    setups.forEach((k, i) => {
      const r = runs(k, t, c), cx = left + labelW + i * colW + colW / 2 - (r.length - 1) * 11;
      r.forEach((ok, j) => out.push(`<circle cx='${cx + j * 22}' cy='${y + 20}' r='7' fill='${ok ? style(k).color : '#ffffff'}' stroke='${style(k).color}' stroke-width='2'><title>${style(k).name}, run ${j + 1}: ${ok ? 'passed' : 'missed'}</title></circle>`));
    });
  });
  const y = top + rows.length * rowH;
  out.push(`<line x1='${left}' x2='${W - 24}' y1='${y}' y2='${y}' stroke='#e5e8eb'/>`, `<text x='${left}' y='${y + 30}' font-size='12' fill='#8b95a1'>The other ${keys.length - rows.length} checks of the ${TASKS} tasks were passed by every setup in every run.</text>`, '</svg>');
  return out.join('\n') + '\n';
};

writeFileSync(join(DOCS, 'tradeoff.svg'), tradeoffChart());
writeFileSync(join(DOCS, 'differences.svg'), diffTable());
writeFileSync(join(DOCS, 'benchmark.svg'), areaChart());
writeFileSync(join(DOCS, 'cost.svg'), costChart());
console.log('Wrote docs/tradeoff.svg, docs/differences.svg, docs/benchmark.svg and docs/cost.svg');
for (const k of all) console.log(k.padEnd(12), pct(picks[k]).toFixed(1) + '%', '$' + avg(picks[k], 'cost').toFixed(3), Math.round(avg(picks[k], 'seconds')) + ' s', picks[k].length + ' runs');
