"""原曲 → song-analysis.json + mv/src/song.js：拍点、响度、人声起音、LRC 偏移估计。
用法：<带 numpy/scipy 的 python> tools/analyze.py"""
import subprocess, json, re, glob, os, numpy as np
from scipy.signal import stft
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
mp3=glob.glob(root+'/audio/*.mp3')[0]; lrc=glob.glob(root+'/audio/*.lrc')[0]
SR=22050
raw=subprocess.run(['ffmpeg','-v','error','-i',mp3,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
x=np.frombuffer(raw,np.float32).reshape(-1,2); dur=len(x)/SR
H=256;N=1024
f,tt,L=stft(x[:,0],SR,nperseg=N,noverlap=N-H); _,_,R=stft(x[:,1],SR,nperseg=N,noverlap=N-H)
fr=SR/H; aL,aR=abs(L),abs(R); M=(aL+aR)/2
def smooth(v,n): return np.convolve(v,np.ones(n)/n,'same')
def flux(S):
    d=np.maximum(0,np.diff(np.log1p(80*S),axis=1,prepend=0)).sum(0); d=np.maximum(0,d-smooth(d,int(fr*.6))); return d/d.std()
on=flux(M)
# 速度：自相关
c=[]
for b in np.arange(55,175,.1):
    l=60/b*fr; s=0
    for m in (1,2,4,8):
        k=l*m; i=int(k); a=k-i; s+=((1-a)*np.dot(on[i:],on[:-i])+a*np.dot(on[i+1:],on[:-i-1]))/len(on)
    c.append((s,b))
c.sort(reverse=True); print('BPM候选',[(round(float(b),1),round(float(s),2)) for s,b in c[:14]])
bpm=float(os.environ.get('BPM',c[0][1])); P=60/bpm*fr
D=np.zeros(len(on));B=-np.ones(len(on),int)
for i in range(len(on)):
    lo=max(0,int(i-2*P));hi=int(i-P/2)
    if hi>lo:
        j=np.arange(lo,hi);s=D[j]-60*np.log((i-j)/P)**2;k=s.argmax()
        if s[k]>0:D[i]=s[k];B[i]=j[k]
    D[i]+=on[i]
i=int(D[-int(P*3):].argmax())+len(D)-int(P*3);beats=[]
while i>=0: beats.append(i/fr); i=B[i]
beats=np.array(beats[::-1]); print('BPM',bpm,'拍数',len(beats),'间隔中位',np.median(np.diff(beats)))
low=M[(f>30)&(f<140)].sum(0); snare=flux(M[(f>1500)&(f<8000)])
lf=flux(M[(f>30)&(f<140)])
at=lambda v,t:max(v[max(0,int(t*fr)-3):int(t*fr)+4],default=0)
for p in range(4): print('小节相位',p,'低频',round(np.mean([at(lf,t) for t in beats[p::4]]),2),'高频',round(np.mean([at(snare,t) for t in beats[p::4]]),2))
# 中置人声
S=abs(L-R); C=np.maximum(0,M-1.5*S); band=(f>250)&(f<4000); V=C[band]
von=flux(V); venv=smooth(V.sum(0),5); venv/=np.percentile(venv,99)
ly=[(int(a)*60+float(b),s) for a,b,s in re.findall(r'\[(\d+):([\d.]+)\](.*)',open(lrc,encoding='utf8').read())]
ly=[l for l in ly if l[0]>25]
best=[]
for o in np.arange(-1.5,1.5,.01): best.append((np.mean([at(von,t+o) for t,_ in ly]),o))
best.sort(reverse=True); print('LRC 整体偏移候选(+为应延后)',[(round(o,2),round(float(s),2)) for s,o in best[:10]])
print('逐句：LRC时间 | 前后0.6s内人声起音(相对秒:强度)')
for t,s in ly:
    a=int((t-.6)*fr);b=int((t+.8)*fr);w=von[a:b];pk=[k for k in range(1,len(w)-1) if w[k]>w[k-1] and w[k]>=w[k+1] and w[k]>1.2]
    print(f'{t:7.2f}',s[:5],' '.join(f'{(k+a)/fr-t:+.2f}:{w[k]:.1f}' for k in pk),'| 前0.5s能量',round(float(venv[int((t-.5)*fr):int(t*fr)].mean()),2),'后',round(float(venv[int(t*fr):int((t+.5)*fr)].mean()),2))
rms=np.sqrt(np.convolve((x.mean(1)**2),np.ones(2205)/2205,'same'))
print('每2秒: 秒 整体dB 低频 人声')
for s in range(0,int(dur),2):
    k=slice(int(s*fr),int((s+2)*fr)); print(f"{s}:{20*np.log10(rms[s*SR:(s+2)*SR].mean()+1e-6):.0f}/{low[k].mean()*10:.1f}/{venv[k].mean():.2f}",end='  ')
print()
fps=30;env=[float(rms[min(len(rms)-1,int(i/fps*SR))]) for i in range(int(dur*fps)+1)];mx=max(env)
out=dict(duration=round(dur,3),bpm=bpm,beats=[round(float(b),3) for b in beats],env=[round(e/mx,3) for e in env])
json.dump(out,open(root+'/song-analysis.json','w'))
open(root+'/mv/src/song.js','w').write('// tools/analyze.py 生成\nwindow.SONG='+json.dumps(out)+';\n')
