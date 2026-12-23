"""LRC → mv/src/lyrics.js + audio/lyrics.srt。只取第 9 行以后的演唱行，文字原样照抄，不改词。"""
import re, json, glob, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ls = [(int(a) * 60 + float(b), s.strip()) for a, b, s in re.findall(r'\[(\d+):([\d.]+)\](.*)', open(glob.glob(root + '/audio/*.lrc')[0], encoding='utf8').read())]
ls = [l for l in ls if l[0] > 29]
END = 266.4; gap = {17: 82.6, 25: 140.6, 34: 180.6, 50: END}  # 间奏前的句子不拖到下一句
out = []
for i, (t, s) in enumerate(ls):
    n = ls[i + 1][0] if i + 1 < len(ls) else END; e = gap.get(i + 1, min(n - .36, t + max(3.0, len(s) * .46 + .8)))
    out.append(dict(n=i + 1, a=round(t, 2), b=round(e, 2), s=s))
open(root + '/mv/src/lyrics.js', 'w').write('// tools/lyrics.py 由 LRC 生成\nwindow.LYRICS=' + json.dumps(out, ensure_ascii=False) + ';\n')
f = lambda t: '%02d:%02d:%02d,%03d' % (t // 3600, t % 3600 // 60, t % 60, round(t % 1 * 1000) % 1000)
open(root + '/audio/lyrics.srt', 'w').write('\n'.join(f"{l['n']}\n{f(l['a'])} --> {f(l['b'])}\n{l['s']}\n" for l in out)); print(len(out), '句')
