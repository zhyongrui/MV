// node tools/cover.mjs → cover/cover-16x9.png（3840×2160）、cover/cover-4x3.png（2880×2160），并出带安全区与小图的检查图
import { open, save, ROOT } from './browser.mjs'; const { b, p } = await open('cover/cover.html'); for (const k of ['16x9', '4x3']) save(await p.evaluate(`cover('${k}')`), `${ROOT}/cover/cover-${k}.png`); await b.close();
