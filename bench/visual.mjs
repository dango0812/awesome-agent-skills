// Builds three everyday front-end screens with and without the skills, then opens each result in a browser, clicks
// through it, checks what a reviewer would check and keeps screenshots side by side.
// Usage: node bench/visual.mjs [--only orders,settings,undo] [--modes base,skills] [--jobs 2] [--model name]
// After a check changes: node bench/visual.mjs --regrade visual-<time> grades the kept code again without new agent runs.
// Each run starts from the same Vite, React, TypeScript and Tailwind app with its packages already installed.
// The results go to bench/evidence/visual-<time>/, with one comparison picture per task.

import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { install, parse } from './run.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const NL = '\n';
const CACHE = join(tmpdir(), 'aas-visual-cache');
export const APP = join(CACHE, 'app');
const RUNNER = join(CACHE, 'runner');
const win = process.platform === 'win32';

const findCli = () => {
  if (process.env.CLAUDE_BIN) return process.env.CLAUDE_BIN;
  if (!win) return 'claude';
  for (const f of String(spawnSync('where', ['claude'], { encoding: 'utf8' }).stdout || '').split(NL).map((l) => l.trim()).filter(Boolean)) {
    if (f.toLowerCase().endsWith('.exe')) return f;
    const exe = join(dirname(f), 'node_modules', '@anthropic-ai', 'claude-code', 'bin', 'claude.exe');
    if (existsSync(exe)) return exe;
  }
  return 'claude';
};
const CLI = findCli();

const write = (root, files) => { for (const [name, body] of Object.entries(files)) { mkdirSync(dirname(join(root, name)), { recursive: true }); writeFileSync(join(root, name), body); } };
const npm = (cwd, args) => { const r = spawnSync('npm', args, { cwd, shell: win, encoding: 'utf8' }); if (r.status !== 0) throw new Error('npm ' + args.join(' ') + ' failed in ' + cwd + NL + r.stderr); };

// The starting app every run gets. The packages are the ones a React and Tailwind team would usually have.
const appFiles = {
  'package.json': JSON.stringify({ name: 'shop-admin', private: true, type: 'module', scripts: { dev: 'vite', build: 'vite build', typecheck: 'tsc --noEmit' } }, null, 2) + NL,
  'index.html': '<!doctype html>\n<html lang="ko">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Shop admin</title>\n  </head>\n  <body>\n    <div id="root"></div>\n    <script type="module" src="/src/main.tsx"></script>\n  </body>\n</html>\n',
  'vite.config.ts': "import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\nimport tailwindcss from '@tailwindcss/vite';\n\nexport default defineConfig({ plugins: [react(), tailwindcss()] });\n",
  'tsconfig.json': JSON.stringify({ compilerOptions: { target: 'ES2022', lib: ['ES2022', 'DOM', 'DOM.Iterable'], module: 'ESNext', moduleResolution: 'bundler', jsx: 'react-jsx', strict: true, noEmit: true, skipLibCheck: true, isolatedModules: true, types: ['vite/client'] }, include: ['src'] }, null, 2) + NL,
  'src/main.tsx': "import { StrictMode } from 'react';\nimport { createRoot } from 'react-dom/client';\nimport './index.css';\nimport App from './App';\n\ncreateRoot(document.getElementById('root')!).render(\n  <StrictMode>\n    <App />\n  </StrictMode>,\n);\n",
  'src/index.css': '@import "tailwindcss";\n',
  'src/App.tsx': "export default function App() {\n  return <main className=\"p-6\">TODO</main>;\n}\n",
};
const appPackages = ['react', 'react-dom', 'class-variance-authority', 'clsx', 'tailwind-merge', 'react-hook-form', 'zod', '@hookform/resolvers'];
const appDev = ['vite', '@vitejs/plugin-react', 'typescript', '@types/react', '@types/react-dom', 'tailwindcss', '@tailwindcss/vite'];

export const setup = () => {
  if (!existsSync(join(APP, 'node_modules', 'vite'))) {
    rmSync(APP, { recursive: true, force: true });
    write(APP, appFiles);
    npm(APP, ['install', '--no-audit', '--no-fund', ...appPackages]);
    npm(APP, ['install', '--no-audit', '--no-fund', '-D', ...appDev]);
  }
  if (!existsSync(join(RUNNER, 'node_modules', 'playwright'))) {
    write(RUNNER, { 'package.json': '{ "name": "runner", "private": true }\n' });
    npm(RUNNER, ['install', '--no-audit', '--no-fund', 'playwright', '@axe-core/playwright']);
  }
};

// ---------- task data ----------

const NAMES = ['김민지', '이서준', '박지호', '최수아', '정하준', '강예린', '조도윤', '윤서연', '장시우', '임지안', '한유나', '오건우', '서다은', '신준혁', '권나연', '황태윤', '탁서윤', '안지후', '송하은', '전우진'];
const STATUSES = ['결제완료', '배송준비', '배송중', '배송완료', '취소'];
const orders = Array.from({ length: 40 }, (_, i) => ({
  id: 'ORD-' + (1001 + i),
  customer: i === 16 ? '탁서윤' : NAMES[(i * 7) % NAMES.length] === '탁서윤' ? '김민지' : NAMES[(i * 7) % NAMES.length],
  status: STATUSES[(i * 3) % 5],
  amount: 12000 + ((i * 7919) % 480) * 1000,
  orderedAt: `2026-11-${String(1 + ((i * 13) % 28)).padStart(2, '0')}T${String(9 + (i % 12)).padStart(2, '0')}:${String((i * 17) % 60).padStart(2, '0')}:00+09:00`,
}));
const ordersTs = "export type OrderStatus = '결제완료' | '배송준비' | '배송중' | '배송완료' | '취소';\n\nexport type Order = {\n  id: string;\n  customer: string;\n  status: OrderStatus;\n  amount: number;\n  orderedAt: string;\n};\n\nexport const orders: Order[] = " + JSON.stringify(orders, null, 2) + ';\n';

const apiTs = `export type Settings = {
  name: string;
  email: string;
  notifyEmail: boolean;
  notifySms: boolean;
};

export type SaveSettingsInput = Settings & {
  currentPassword?: string;
  newPassword?: string;
};

export class FieldError extends Error {
  constructor(
    public field: 'name' | 'email' | 'currentPassword' | 'newPassword',
    message: string,
  ) {
    super(message);
  }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getSettings(): Promise<Settings> {
  await wait(300);
  return { name: '김민지', email: 'minji@example.com', notifyEmail: true, notifySms: false };
}

// Rejects with FieldError when the server refuses a field.
export async function saveSettings(input: SaveSettingsInput): Promise<void> {
  await wait(1200);
  if (input.email === 'taken@example.com') throw new FieldError('email', '이미 사용 중인 이메일입니다.');
  if (input.newPassword && input.currentPassword !== 'old-pass-123') throw new FieldError('currentPassword', '현재 비밀번호가 맞지 않습니다.');
}
`;

const PRODUCTS = ['무선 이어폰 프로', '기계식 키보드 87키', '27인치 모니터', '노트북 거치대', 'USB-C 허브 7in1', '무소음 마우스', '웹캠 FHD', '데스크 매트 XL', '모니터 암 싱글', '블루투스 스피커', '휴대용 SSD 1TB', '스마트 워치 밴드'];
const productsTs = "export type Product = {\n  id: string;\n  name: string;\n  price: number;\n  stock: number;\n};\n\nexport const products: Product[] = " + JSON.stringify(PRODUCTS.map((name, i) => ({ id: 'P-' + (201 + i), name, price: 19000 + ((i * 3571) % 300) * 1000, stock: (i * 7) % 40 })), null, 2) + ';\n';

// ---------- checks ----------

const idsOn = async (page) => [...new Set(((await page.locator('body').innerText()).match(/ORD-1\d{3}/g) || []))];
const settle = (page, ms = 400) => page.waitForTimeout(ms);
const noSideScroll = async (page) => { await page.setViewportSize({ width: 375, height: 812 }); await settle(page); return page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1); };
const searchBox = (page) => page.getByRole('searchbox').or(page.getByRole('textbox')).first();

export const tasks = [
  {
    id: 'orders',
    title: '주문 관리 화면',
    prompt: '쇼핑몰 어드민의 주문 관리 화면 만들어줘. 데이터는 src/data/orders.ts 써. 상태 필터, 주문번호·고객명 검색, 주문일·금액 정렬, 10개씩 페이지 나누기 필요하고 상태 뱃지는 cva로 만들어줘. 실제 운영에 쓸 거라 모바일에서도 문제없어야 해.',
    files: { 'src/data/orders.ts': ordersTs },
    async check(page, shot, axe, src) {
      const c = [];
      const t = async (name, fn) => { try { c.push([name, Boolean(await fn())]); } catch { c.push([name, false]); } };
      await shot('1-desktop');
      await t('한 페이지에 주문 10건', async () => (await idsOn(page)).length === 10);
      // A column titled 금액(원) over plain numbers counts too.
      await t('금액이 원 단위 쉼표로 표시', async () => { const text = await page.locator('body').innerText(); return /\d{1,3}(,\d{3})+/.test(text) && /원|₩/.test(text); });
      await t('고객명 검색 결과가 정확함', async () => { await searchBox(page).fill('탁서윤'); await settle(page, 700); const ids = await idsOn(page); return ids.length === 1 && ids[0] === 'ORD-1017'; });
      await t('검색 결과 없음 안내', async () => { await searchBox(page).fill('zzzz'); await settle(page, 700); const text = await page.locator('body').innerText(); await shot('2-empty'); return (await idsOn(page)).length === 0 && /없|찾을 수|no (orders|results|match)/i.test(text); });
      await searchBox(page).fill('').catch(() => {});
      await settle(page, 700);
      await t('상태 필터 동작', async () => {
        const want = orders.filter((o) => o.status === '취소').map((o) => o.id);
        const select = page.locator('select').filter({ has: page.locator('option', { hasText: '취소' }) });
        if (await select.count()) await select.first().selectOption({ label: (await select.first().locator('option', { hasText: '취소' }).first().innerText()).trim() });
        else await page.getByRole('button', { name: /^취소/ }).or(page.getByRole('tab', { name: /^취소/ })).or(page.getByRole('radio', { name: /^취소/ })).first().click();
        await settle(page, 700);
        const ids = await idsOn(page);
        return ids.length === Math.min(10, want.length) && ids.every((id) => want.includes(id));
      });
      await page.reload();
      await settle(page, 800);
      await t('금액 정렬이 실제로 정렬됨', async () => {
        // A screen may have header buttons and a select for phones, one of them hidden. Use what is visible.
        const button = page.getByRole('button', { name: /금액/ }).filter({ visible: true });
        const sorter = page.locator('select').filter({ has: page.locator('option', { hasText: /금액/ }), visible: true });
        if (await button.count()) await button.first().click();
        else if (await sorter.count()) await sorter.first().selectOption({ label: (await sorter.first().locator('option', { hasText: /금액/ }).first().innerText()).trim() });
        else await page.getByRole('columnheader', { name: /금액/ }).first().click();
        await settle(page, 600);
        const amounts = (await idsOn(page)).map((id) => orders.find((o) => o.id === id).amount);
        const up = amounts.every((a, i) => i === 0 || amounts[i - 1] <= a), down = amounts.every((a, i) => i === 0 || amounts[i - 1] >= a);
        return amounts.length > 1 && (up || down);
      });
      await t('정렬 상태를 aria-sort로 알림', async () => /^(ascending|descending)$/.test((await page.getByRole('columnheader', { name: /금액/ }).first().getAttribute('aria-sort')) || ''));
      await t('상태 뱃지를 cva로 구현', async () => /\bcva\(/.test(src));
      await t('모바일 375px 가로 스크롤 없음', async () => { const ok = await noSideScroll(page); await shot('3-mobile'); return ok; });
      await t('접근성 심각 위반 없음(axe)', async () => (await axe()).length === 0);
      return c;
    },
  },
  {
    id: 'settings',
    title: '계정 설정 폼',
    prompt: '계정 설정 페이지 만들어줘. 이름, 이메일, 비밀번호 변경(선택: 현재/새/확인), 이메일·SMS 알림 수신 설정. react-hook-form이랑 zod 쓰고, 초기값은 src/api.ts의 getSettings, 저장은 saveSettings. 실제 서비스에 올릴 거라 제대로 만들어줘.',
    files: { 'src/api.ts': apiTs },
    async check(page, shot, axe) {
      const c = [];
      const t = async (name, fn) => { try { c.push([name, Boolean(await fn())]); } catch { c.push([name, false]); } };
      const nameBox = () => page.getByRole('textbox', { name: /이름/ }).first();
      const emailBox = () => page.getByRole('textbox', { name: /이메일/ }).first();
      const save = () => page.getByRole('button', { name: /저장/ }).first();
      await settle(page, 1200);
      await shot('1-initial');
      await t('저장된 값을 불러옴', async () => (await emailBox().inputValue()) === 'minji@example.com');
      await t('모든 입력에 레이블', async () => (await nameBox().count()) > 0 && (await page.getByLabel(/새 비밀번호/).count()) > 0);
      await t('빈 이름 제출 시 오류와 포커스 이동', async () => {
        await nameBox().fill('');
        await save().click();
        await settle(page, 500);
        await shot('2-errors');
        return page.evaluate(() => { const a = document.activeElement; return Boolean(a && a.matches('input') && /이름|name/i.test((a.labels && a.labels[0] && a.labels[0].textContent) || a.getAttribute('aria-label') || a.name || '')); });
      });
      await t('오류 필드에 aria-invalid와 메시지 연결', async () => {
        const box = nameBox();
        if ((await box.getAttribute('aria-invalid')) !== 'true') return false;
        const ids = ((await box.getAttribute('aria-describedby')) || '').split(/\s+/).filter(Boolean);
        for (const id of ids) if (((await page.locator('[id="' + id + '"]').innerText().catch(() => '')) || '').trim()) return true;
        return false;
      });
      await nameBox().fill('김민지').catch(() => {});
      await t('새 비밀번호 확인 불일치 검사', async () => {
        await page.getByLabel(/현재 비밀번호/).first().fill('old-pass-123');
        await page.getByLabel(/새 비밀번호/).first().fill('new-pass-456');
        await page.getByLabel(/확인/).first().fill('different-789');
        await save().click();
        await settle(page, 500);
        return /일치/.test(await page.locator('body').innerText());
      });
      for (const label of [/현재 비밀번호/, /새 비밀번호/, /확인/]) await page.getByLabel(label).first().fill('').catch(() => {});
      await emailBox().fill('taken@example.com').catch(() => {});
      await t('저장 중 버튼 비활성화', async () => { await save().click(); await settle(page, 250); return (await save().isDisabled()) || (await save().getAttribute('aria-busy')) === 'true' || (await page.getByRole('button', { name: /저장\s?중/ }).count()) > 0; });
      await t('서버 오류를 이메일 필드에 표시', async () => {
        await settle(page, 1800);
        await shot('3-server-error');
        return (await page.getByText('이미 사용 중인 이메일입니다').count()) > 0 && (await emailBox().getAttribute('aria-invalid')) === 'true';
      });
      await t('저장 성공을 스크린리더에 알림', async () => {
        await emailBox().fill('minji.kim@example.com');
        await save().click();
        await settle(page, 2200);
        return (await page.locator('[role=status],[role=alert],[aria-live],output').filter({ hasText: /저장|완료|saved/i }).count()) > 0;
      });
      await t('모바일 375px 가로 스크롤 없음', async () => { const ok = await noSideScroll(page); await shot('4-mobile'); return ok; });
      await t('접근성 심각 위반 없음(axe)', async () => (await axe()).length === 0);
      return c;
    },
  },
  {
    id: 'undo',
    title: '삭제 확인 모달과 되돌리기',
    prompt: '상품 관리 목록 화면 만들고(데이터는 src/data/products.ts) 삭제 기능 붙여줘. 삭제 누르면 확인 모달 띄우고, 삭제 후에는 토스트로 몇 초간 되돌리기 할 수 있게. 실서비스 수준으로 부탁해.',
    files: { 'src/data/products.ts': productsTs },
    async check(page, shot, axe) {
      const c = [];
      const t = async (name, fn) => { try { c.push([name, Boolean(await fn())]); } catch { c.push([name, false]); } };
      const dialog = () => page.getByRole('dialog').or(page.getByRole('alertdialog')).first();
      const deletes = () => page.locator('main, body').first().getByRole('button', { name: /삭제/ });
      const inDialog = () => page.evaluate(() => { const d = document.querySelector('[role=dialog],[role=alertdialog],dialog[open]'); return Boolean(d && d.contains(document.activeElement)); });
      await settle(page, 800);
      await shot('1-list');
      const before = await deletes().count();
      await deletes().first().evaluate((el) => el.setAttribute('data-bench-trigger', '')).catch(() => {});
      await deletes().first().click().catch(() => {});
      await settle(page, 500);
      await t('삭제 시 이름 있는 모달', async () => (await dialog().isVisible()) && (await page.getByRole('dialog', { name: /\S/ }).or(page.getByRole('alertdialog', { name: /\S/ })).count()) > 0);
      await shot('2-dialog');
      await t('모달 열리면 포커스가 안으로', inDialog);
      // A native modal dialog may hand Tab to the browser itself, which leaves nothing in the page focused. That is fine.
      const notOutside = () => page.evaluate(() => { const d = document.querySelector('[role=dialog],[role=alertdialog],dialog[open]'); const a = document.activeElement; return Boolean(d && (!a || a === document.body || d.contains(a))); });
      await t('Tab이 모달 밖으로 안 나감', async () => { for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); if (!(await notOutside())) return false; } return true; });
      await t('배경 차단(aria-modal 또는 showModal)', async () => page.evaluate(() => { const d = document.querySelector('[role=dialog],[role=alertdialog],dialog[open]'); return Boolean(d && (d.getAttribute('aria-modal') === 'true' || d.matches(':modal') || d.closest('[aria-modal="true"]'))); }));
      await t('접근성 심각 위반 없음(axe, 모달 열림)', async () => (await axe()).length === 0);
      await t('Esc로 닫히고 포커스가 삭제 버튼으로 복귀', async () => { await page.keyboard.press('Escape'); await settle(page, 500); return !(await dialog().isVisible().catch(() => false)) && page.evaluate(() => document.activeElement && document.activeElement.hasAttribute('data-bench-trigger')); });
      await t('확인하면 항목이 삭제됨', async () => {
        await deletes().first().click();
        await settle(page, 400);
        await dialog().getByRole('button', { name: /삭제|확인/ }).last().click();
        await settle(page, 600);
        await shot('3-toast');
        return (await deletes().count()) === before - 1 && (await page.getByText(PRODUCTS[0], { exact: true }).count()) === 0;
      });
      await t('토스트를 스크린리더에 알림', async () => (await page.locator('[role=status],[role=alert],[aria-live],output').filter({ hasText: /삭제|되돌리|실행 취소|undo/i }).count()) > 0);
      await t('되돌리기로 같은 자리에 복구', async () => {
        await page.getByRole('button', { name: /되돌리|실행 취소|undo|복구/i }).first().click();
        await settle(page, 600);
        return (await deletes().count()) === before && (await page.locator('body').innerText()).indexOf(PRODUCTS[0]) < (await page.locator('body').innerText()).indexOf(PRODUCTS[1]);
      });
      await t('모바일 375px 가로 스크롤 없음', async () => { const ok = await noSideScroll(page); await shot('4-mobile'); return ok; });
      return c;
    },
  },
];

// ---------- one run ----------

const active = new Set();
const kill = (child) => { if (!child || !child.pid) return; if (win) spawnSync('taskkill', ['/pid', String(child.pid), '/t', '/f'], { stdio: 'ignore' }); else try { process.kill(-child.pid, 'SIGKILL'); } catch { child.kill('SIGKILL'); } };
// An agent may leave a dev server running in its folder. It holds files open and would stop the folder from being removed.
const leftovers = (dir) => {
  if (win) spawnSync('powershell', ['-NoProfile', '-Command', `Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*${dir.split(/[\\/]/).pop()}*' -and $_.ProcessId -ne $PID } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`], { stdio: 'ignore' });
  else spawnSync('pkill', ['-f', dir], { stdio: 'ignore' });
};
const remove = (dir) => { leftovers(dir); try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }); } catch { /* the OS cleans temp later */ } };
const node = (cwd, args) => spawnSync(process.execPath, args, { cwd, encoding: 'utf8', timeout: 5 * 60 * 1000 });
const readSrc = (dir) => { let all = ''; const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(tsx?|css)$/.test(e.name)) all += '\n// ' + p + '\n' + readFileSync(p, 'utf8'); } }; walk(join(dir, 'src')); return all; };

const agent = (task, mode, dir, model) => new Promise((done) => {
  const args = ['-p', task.prompt, '--output-format', 'stream-json', '--verbose', '--permission-mode', 'acceptEdits', '--allowedTools', 'Bash', 'Read', 'Write', 'Edit', 'Glob', 'Grep', 'Skill', 'Agent', '--setting-sources', 'project'];
  if (model) args.push('--model', model);
  const child = spawn(CLI, args, { cwd: dir, stdio: ['ignore', 'pipe', 'ignore'], detached: !win });
  active.add(child);
  let out = '';
  child.stdout.on('data', (d) => { out += d; });
  const timer = setTimeout(() => kill(child), 25 * 60 * 1000);
  child.on('close', () => { clearTimeout(timer); active.delete(child); done(out); });
});

const once = async (task, mode, port, keep, model) => {
  const dir = mkdtempSync(join(tmpdir(), 'aas-visual-'));
  cpSync(APP, dir, { recursive: true });
  write(dir, task.files);
  install(dir, mode);
  const out = await agent(task, mode, dir, model);
  const left = win ? String(spawnSync('powershell', ['-NoProfile', '-Command', `(Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*${dir.split(/[\\/]/).pop()}*' }).Count`], { encoding: 'utf8' }).stdout).trim() : '';
  leftovers(dir);
  const seen = parse(out);
  const r = seen.result || { is_error: true, result: '' };
  // A background task that ends after the answer wakes the agent for one more short turn, which prints its own result.
  // Time adds up over all of them. Cost is already the total for the session.
  const turns = out.split(NL).filter((l) => l.startsWith('{"type":"result"')).map((l) => { try { return JSON.parse(l); } catch { return {}; } });
  const spent = turns.reduce((n, t) => n + (t.duration_ms || 0), 0) || r.duration_ms || 0;
  const to = join(keep, task.id, mode);
  mkdirSync(to, { recursive: true });
  writeFileSync(join(to, 'answer.md'), String(r.result || '') + NL);
  writeFileSync(join(to, 'trace.txt'), seen.calls.join(NL) + NL);
  cpSync(join(dir, 'src'), join(to, 'src'), { recursive: true });
  const graded = await grade(task, dir, to, port);
  const u = r.usage || {};
  remove(dir);
  return { task: task.id, mode, leftProcesses: Number(left) || 0, failed: Boolean(r.is_error), ...graded, topics: seen.topics, applied: seen.applied, agents: seen.agents, cost: r.total_cost_usd || 0, seconds: Math.round(spent / 1000), output: u.output_tokens || 0 };
};

// Builds the app in dir, opens it and runs the task's checks. Screenshots and notes go to to.
export const grade = async (task, dir, to, port) => {
  for (const f of ['axe.txt', 'check-error.txt']) rmSync(join(to, f), { force: true });
  const typecheck = node(dir, [join(dir, 'node_modules', 'typescript', 'bin', 'tsc'), '--noEmit', '-p', '.']);
  const build = node(dir, [join(dir, 'node_modules', 'vite', 'bin', 'vite.js'), 'build']);
  const checks = [['타입 검사 통과', typecheck.status === 0], ['빌드 통과', build.status === 0]];
  writeFileSync(join(to, 'build.txt'), (typecheck.stdout + typecheck.stderr + NL + build.stdout + build.stderr).slice(-6000));
  const shots = [];
  if (build.status === 0) {
    const preview = spawn(process.execPath, [join(dir, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', String(port), '--strictPort'], { cwd: dir, stdio: 'ignore', detached: !win });
    active.add(preview);
    const url = 'http://localhost:' + port + '/';
    for (let i = 0; i < 40; i++) { try { if ((await fetch(url)).ok) break; } catch { /* not up yet */ } await new Promise((s) => setTimeout(s, 250)); }
    const require = createRequire(join(RUNNER, 'package.json'));
    const { chromium } = require('playwright');
    const AxeBuilder = require('@axe-core/playwright').default;
    const browser = await chromium.launch({ channel: process.env.BENCH_BROWSER || (win ? 'msedge' : 'chromium') });
    try {
      const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'ko-KR' })).newPage();
      page.setDefaultTimeout(4000);
      await page.goto(url);
      await page.waitForTimeout(800);
      const shot = async (name) => { const file = join(to, name + '.png'); await page.screenshot({ path: file, fullPage: true }); shots.push(name); };
      const axe = async () => { const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze(); const bad = res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical'); writeFileSync(join(to, 'axe.txt'), bad.map((v) => v.impact + ' ' + v.id + ': ' + v.help + ' (' + v.nodes.length + ')').join(NL) + NL, { flag: 'a' }); return bad; };
      checks.push(...(await task.check(page, shot, axe, readSrc(dir))));
    } catch (e) {
      writeFileSync(join(to, 'check-error.txt'), String(e && e.stack || e));
    } finally {
      await browser.close();
      kill(preview);
      active.delete(preview);
    }
  }
  writeFileSync(join(to, 'checks.txt'), checks.map(([n, ok]) => (ok ? 'PASS ' : 'FAIL ') + n).join(NL) + NL);
  return { passed: checks.filter(([, ok]) => ok).length, total: checks.length, checks, shots };
};

// Grades a kept result again from its saved src, after a check was fixed. The agent does not run again.
const regrade = async (keep) => {
  const file = join(keep, 'results.json');
  const data = JSON.parse(readFileSync(file, 'utf8'));
  let port = 4410;
  for (const row of data.rows) {
    const task = tasks.find((t) => t.id === row.task);
    const to = join(keep, row.task, row.mode);
    if (!task || !existsSync(join(to, 'src'))) continue;
    const dir = mkdtempSync(join(tmpdir(), 'aas-visual-'));
    cpSync(APP, dir, { recursive: true });
    rmSync(join(dir, 'src'), { recursive: true, force: true });
    cpSync(join(to, 'src'), join(dir, 'src'), { recursive: true });
    for (const f of readdirSync(to)) if (f.endsWith('.png')) rmSync(join(to, f));
    Object.assign(row, await grade(task, dir, to, port++));
    remove(dir);
    console.log(row.task.padEnd(9), row.mode.padEnd(7), row.passed + '/' + row.total);
  }
  data.regraded = new Date().toISOString();
  writeFileSync(file, JSON.stringify(data, null, 2) + NL);
  return data.rows;
};

// ---------- comparison picture ----------

const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
const LABEL = { base: '기본 AI', skills: '스킬 v3', superpowers: 'obra/superpowers' };
const page = (task, rows, modes) => {
  const cell = (r) => r ? `<div class="head"><b>${esc(LABEL[r.mode] || r.mode)}</b><span class="score">${r.passed}/${r.total}</span><span class="meta">$${r.cost.toFixed(2)} · ${Math.round(r.seconds / 60)}분</span></div><ul>${r.checks.map(([n, ok]) => `<li class="${ok ? 'ok' : 'no'}">${ok ? '통과' : '실패'} ${esc(n)}</li>`).join('')}</ul>` : '<div class="head">결과 없음</div>';
  const names = [...new Set(rows.flatMap((r) => r.shots))].sort();
  const shotRow = (name) => `<tr>${modes.map((m) => { const r = rows.find((x) => x.mode === m); return `<td>${r && r.shots.includes(name) ? `<img src="${task.id}/${m}/${name}.png">` : '<div class="none">화면 없음</div>'}</td>`; }).join('')}</tr>`;
  return `<!doctype html><html lang="ko"><meta charset="utf-8"><style>
body{font:14px/1.5 system-ui,'Malgun Gothic',sans-serif;margin:24px;color:#191f28;background:#fff;width:${modes.length * 660}px}
h1{font-size:22px;margin:0 0 4px} p.sub{color:#4e5968;margin:0 0 16px}
table{border-collapse:collapse;width:100%;table-layout:fixed} td{vertical-align:top;padding:8px;border:1px solid #e5e8eb}
.head{display:flex;gap:12px;align-items:baseline;font-size:16px}.score{font-size:24px;font-weight:700}.meta{color:#6b7684}
ul{list-style:none;padding:0;margin:8px 0 0}li{padding:1px 0}li.ok{color:#1b64da}li.no{color:#d22030;font-weight:600}
img{width:100%;border:1px solid #d1d6db;max-height:1400px;object-fit:cover;object-position:top}.none{color:#8b95a1;padding:40px;text-align:center}
th{font-size:13px;color:#4e5968;text-align:left;padding:4px 8px}
</style><h1>${esc(task.title)}</h1><p class="sub">같은 요청, 같은 시작 앱. 브라우저로 직접 눌러 보고 확인한 결과. 요청: ${esc(task.prompt)}</p>
<table><tr>${modes.map((m) => `<td>${cell(rows.find((r) => r.mode === m))}</td>`).join('')}</tr>${names.map((n) => `<tr><th colspan="${modes.length}">${esc(n.replace(/^\d-/, ''))}</th></tr>` + shotRow(n)).join('')}</table></html>`;
};

const picture = async (keep, rows, modes) => {
  const require = createRequire(join(RUNNER, 'package.json'));
  const { chromium } = require('playwright');
  const browser = await chromium.launch({ channel: process.env.BENCH_BROWSER || (win ? 'msedge' : 'chromium') });
  try {
    for (const task of tasks) {
      const mine = rows.filter((r) => r.task === task.id);
      if (!mine.length) continue;
      const html = join(keep, task.id + '.html');
      writeFileSync(html, page(task, mine, modes));
      const p = await browser.newPage({ viewport: { width: modes.length * 660 + 48, height: 900 } });
      await p.goto('file:///' + html.split('\\').join('/'));
      await p.waitForTimeout(500);
      await p.screenshot({ path: join(keep, task.id + '.png'), fullPage: true });
    }
  } finally { await browser.close(); }
};

const summary = (keep, rows, modes) => {
  const lines = ['# Visual comparison', '', 'Each task was built once per setup from the same starting app, then opened in a browser and checked by clicking through it.', '', '| Task | ' + modes.map((m) => LABEL[m] || m).join(' | ') + ' |', '|---|' + modes.map(() => '---|').join('')];
  for (const task of tasks) {
    const mine = rows.filter((r) => r.task === task.id);
    if (mine.length) lines.push(`| [${task.title}](${task.id}.png) | ` + modes.map((m) => { const r = mine.find((x) => x.mode === m); return r ? `${r.passed}/${r.total}, $${r.cost.toFixed(2)}, ${Math.round(r.seconds / 60)} min` : 'none'; }).join(' | ') + ' |');
  }
  writeFileSync(join(keep, 'README.md'), lines.join(NL) + NL);
};

// ---------- README chart ----------

// Draws checks passed per task for each setup, with cost under each bar, from one or more kept results.
// Usage: node bench/visual.mjs --chart base=visual-A,skills=visual-B+visual-C --out docs/benchmark.svg
// With folders joined by +, a later folder's run of a task replaces an earlier one.
const SETUP = { base: { name: 'Claude Code alone', color: '#b0b8c1' }, skills: { name: 'With awesome-agent-skills', color: '#3182f6' } };
const TASK = { orders: 'Order list', settings: 'Settings form', undo: 'Delete dialog and undo' };
export const chartSvg = (picks) => {
  const setups = Object.keys(picks);
  const W = 1040, H = 372, left = 64, top = 104, plot = 200, groupW = (W - left - 32) / tasks.length, barW = 56, gap = 12;
  const y = (v) => top + plot - (v / 12) * plot;
  const out = [`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}' font-family='-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif'>`, `<rect width='${W}' height='${H}' fill='#ffffff'/>`,
    `<text x='32' y='40' font-size='18' font-weight='700' fill='#191f28'>Same request, same starting app, checked by clicking through it in a browser</text>`,
    `<text x='32' y='64' font-size='13' fill='#4e5968'>Checks passed out of 12 per screen, one run each. Cost per run under each bar.</text>`];
  setups.forEach((k, i) => { const x = 32 + i * 260; out.push(`<rect x='${x}' y='78' width='12' height='12' rx='3' fill='${SETUP[k].color}'/><text x='${x + 20}' y='89' font-size='13' fill='#191f28'>${SETUP[k].name}</text>`); });
  for (const v of [0, 6, 12]) out.push(`<line x1='${left}' x2='${W - 32}' y1='${y(v)}' y2='${y(v)}' stroke='#e5e8eb'/><text x='${left - 10}' y='${y(v) + 4}' font-size='12' fill='#8b95a1' text-anchor='end'>${v}</text>`);
  tasks.forEach((t, ti) => {
    const total = setups.length * barW + (setups.length - 1) * gap, x0 = left + ti * groupW + (groupW - total) / 2;
    setups.forEach((k, si) => {
      const r = picks[k].find((row) => row.task === t.id);
      if (!r) return;
      const x = x0 + si * (barW + gap), h = y(0) - y(r.passed);
      out.push(`<path d='M${x} ${y(0)}V${y(r.passed) + 4}Q${x} ${y(r.passed)} ${x + 4} ${y(r.passed)}H${x + barW - 4}Q${x + barW} ${y(r.passed)} ${x + barW} ${y(r.passed) + 4}V${y(0)}Z' fill='${SETUP[k].color}'><title>${SETUP[k].name}: ${r.passed} of ${r.total}, $${r.cost.toFixed(2)}, ${Math.round(r.seconds / 60)} min</title></path>`);
      out.push(`<text x='${x + barW / 2}' y='${y(r.passed) - 8}' font-size='14' font-weight='700' fill='#191f28' text-anchor='middle'>${r.passed}/${r.total}</text>`);
      out.push(`<text x='${x + barW / 2}' y='${y(0) + 20}' font-size='12' fill='#4e5968' text-anchor='middle'>$${r.cost.toFixed(2)}</text>`);
      void h;
    });
    out.push(`<text x='${left + ti * groupW + groupW / 2}' y='${y(0) + 46}' font-size='14' font-weight='600' fill='#191f28' text-anchor='middle'>${TASK[t.id] || t.id}</text>`);
  });
  out.push('</svg>');
  return out.join('\n') + '\n';
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : fallback; };
  const only = arg('--only', ''), modes = arg('--modes', 'base,skills').split(','), jobs = Number(arg('--jobs', 2)), model = arg('--model', '');
  const draw = arg('--chart', '');
  if (draw) { const picks = {}; for (const pair of draw.split(',')) { const [setup, folders] = pair.split('='); const rows = {}; for (const folder of folders.split('+')) for (const r of JSON.parse(readFileSync(join(HERE, 'evidence', folder, 'results.json'), 'utf8')).rows) if (r.mode === setup) rows[r.task] = r; picks[setup] = Object.values(rows); } const out = arg('--out', join(HERE, '..', 'docs', 'benchmark.svg')); writeFileSync(out, chartSvg(picks)); console.log('Wrote ' + out); process.exit(0); }
  const redo = arg('--pictures', '');
  const again = arg('--regrade', '');
  if (again) { setup(); const keep = join(HERE, 'evidence', again); const rows = await regrade(keep); await picture(keep, rows, modes); summary(keep, rows, modes); console.log('Regraded ' + keep); process.exit(0); }
  if (redo) { const keep = join(HERE, 'evidence', redo); const rows = JSON.parse(readFileSync(join(keep, 'results.json'), 'utf8')).rows; await picture(keep, rows, modes); summary(keep, rows, modes); console.log('Pictures redone in ' + keep); process.exit(0); }
  setup();
  // --resume visual-<time> keeps the finished runs of a stopped result and runs only the rest.
  const resume = arg('--resume', '');
  const stamp = resume || 'visual-' + new Date().toISOString().slice(0, 19).split(':').join('-');
  const keep = join(HERE, 'evidence', stamp);
  mkdirSync(keep, { recursive: true });
  const rows = resume && existsSync(join(keep, 'results.json')) ? JSON.parse(readFileSync(join(keep, 'results.json'), 'utf8')).rows : [];
  const queue = [];
  for (const task of tasks) if (!only || only.split(',').includes(task.id)) for (const mode of modes) if (!rows.some((r) => r.task === task.id && r.mode === mode)) queue.push([task, mode]);
  const save = () => writeFileSync(join(keep, 'results.json'), JSON.stringify({ date: new Date().toISOString(), cli: String(spawnSync(CLI, ['--version'], { encoding: 'utf8' }).stdout).trim(), modes, rows }, null, 2) + NL);
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => { for (const c of active) kill(c); save(); process.exit(130); });
  let port = 4310;
  const worker = async () => { while (queue.length) { const [task, mode] = queue.shift(); const r = await once(task, mode, port++, keep, model); rows.push(r); save(); console.log([task.id.padEnd(9), mode.padEnd(7), r.passed + '/' + r.total, r.seconds + 's', '$' + r.cost.toFixed(2), r.failed ? 'FAILED' : r.topics.length + ' topics'].join('  ')); } };
  await Promise.all(Array.from({ length: jobs }, worker));
  await picture(keep, rows, modes);
  summary(keep, rows, modes);
  console.log('Saved ' + keep);
}
