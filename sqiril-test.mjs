#!/usr/bin/env node
// Runs UI tests in a running Sqiril (started with --dev or --mcp), with no AI. Exit code 1 if any test fails.
// One file with no imports beyond Node itself: copy it into your own project and run it there (Node 22).
//   node sqiril-test.mjs <folder | test.md | test.json> [--profile=name] [--lenient] [--slow[=ms]] [--quit] [--set key=value ...]
// --quit closes Sqiril when the tests are done (development mode only).
// Strict by default: a step whose label was reworded FAILS instead of passing as "healed" (use --lenient to allow healing).
// {key} placeholders in a test's "start" and step urls are replaced by --set key=value.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const slow = Number((args.find((a) => a.startsWith('--slow=')) || '').slice(7)) || (args.includes('--slow') ? 500 : 0); // watch it: pause before each step
const flag = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const target = args.find((a) => !a.startsWith('--') && !/^\w+=/.test(a));
const vars = Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => a.split(/=(.*)/s).slice(0, 2)));
if (!target) { console.error('Usage: sqiril-test <folder|test.md|test.json> [--profile=name] [--lenient] [--slow[=ms]] [key=value ...]'); process.exit(2); }

const profile = flag('profile') || process.env.SQIRIL_PROFILE;
// Same folder Electron calls appData: ~/.config (Linux), ~/Library/Application Support (macOS), %APPDATA% (Windows).
const appData = process.platform === 'win32' ? (process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming')) : process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Application Support') : (process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config'));
const cfg = path.join(appData, 'sqirilbrowser' + (profile ? '-' + profile : ''), 'mcp.json');
let conn;
try { conn = JSON.parse(fs.readFileSync(cfg, 'utf8')); } catch { console.error(`Sqiril is not running in dev mode (no ${cfg}). Start it with: sqiril --dev${profile ? ' --profile=' + profile : ''}`); process.exit(2); }

let id = 0;
const call = async (name, a) => {
  const r = await fetch(conn.url, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', authorization: 'Bearer ' + conn.token }, body: JSON.stringify({ jsonrpc: '2.0', id: ++id, method: 'tools/call', params: { name, arguments: a } }) });
  if (!r.ok) throw new Error(`Sqiril answered ${r.status}`);
  const j = await r.json();
  return { text: j.result.content.map((x) => x.text).join('\n'), error: !!j.result.isError };
};
// Markdown tests go to Sqiril as written (it parses them and names a line it does not understand); JSON tests as a spec.
const readTest = (f) => (f.endsWith('.md') ? { markdown: fs.readFileSync(f, 'utf8') } : { spec: JSON.parse(fs.readFileSync(f, 'utf8')) });
const fill = (v) => (typeof v === 'string' ? v.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m) : Array.isArray(v) ? v.map(fill) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)])) : v);

const files = fs.statSync(target).isDirectory() ? fs.readdirSync(target).filter((x) => /\.(json|md)$/.test(x)).sort().map((x) => path.join(target, x)) : [target];
let failed = 0;
for (const f of files) {
  const r = await Promise.resolve().then(() => call('test_run', { ...fill(readTest(f)), strict: !args.includes('--lenient'), slow_ms: slow })).catch((e) => ({ error: true, text: `FAIL ${path.basename(f)}: ${e.message}` }));
  if (r.error || !r.text.startsWith('PASS')) failed++;
  console.log(r.text + '\n');
}
console.log(failed ? `${failed} of ${files.length} test(s) failed` : `all ${files.length} test(s) passed`);
if (args.includes('--quit')) { await call('quit_browser', {}).catch(() => {}); console.log('Sqiril closed.'); }
process.exit(failed ? 1 : 0);
