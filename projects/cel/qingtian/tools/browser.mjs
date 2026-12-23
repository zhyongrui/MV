// 无头 Chrome 打开工程页。puppeteer-core 优先用本项目的，没有就借用仓库里已装的那份。
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
export const ROOT = path.resolve(import.meta.dirname, '..');
function load() { for (const b of [ROOT, path.join(ROOT, '../../../../../projects/faruxue-genshin')]) { try { return createRequire(path.join(b, 'x.js'))('puppeteer-core'); } catch {} } throw new Error('缺 puppeteer-core：在 projects/cel/qingtian 里运行 npm i'); }
export async function open(file = 'mv/index.html', w = 1920, h = 1080, dpr = 1) {
  const pp = load(), b = await (pp.default || pp).launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--force-color-profile=srgb'], defaultViewport: { width: w, height: h, deviceScaleFactor: dpr }, protocolTimeout: 600000 });
  const p = await b.newPage(); p.on('pageerror', e => console.error('页面报错', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('console', m.text()); });
  await p.goto(pathToFileURL(path.join(ROOT, file)).href + '?render'); await p.waitForFunction('window.ready===true', { timeout: 60000 }); return { b, p };
}
export const save = (u, f) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.from(u.slice(u.indexOf(',') + 1), 'base64')); };
