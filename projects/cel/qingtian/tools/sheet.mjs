// node tools/sheet.mjs [turn|sil|face|run …] → review/sheet-*.png
import { open, save, ROOT } from './browser.mjs'; const { b, p } = await open('mv/sheet.html');
for (const k of process.argv.length > 2 ? process.argv.slice(2) : ['turn', 'sil', 'face', 'run']) save(await p.evaluate(`sheet('${k}')`), `${ROOT}/review/sheet-${k}.png`); await b.close();
