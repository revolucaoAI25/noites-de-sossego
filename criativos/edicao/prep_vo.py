"""Narração: tira o silêncio do início (fala começa em 0,3 s), encurta pausas longas e transcreve com timestamps por palavra."""
import json, subprocess, sys, numpy as np
from stt_local import transcrever
SR = 48000
def pcm(f):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def proc(cid, take='take2', max_pausa=0.42, alvo=0.28):
    x = pcm(f'drive/03_narracoes/NDS_{cid}_narracao_Raquel_{take}.mp3')
    fr = SR//100; n = len(x)//fr
    db = 20*np.log10(np.sqrt((x[:n*fr].reshape(n,fr)**2).mean(1))+1e-9)
    voz = db > -45
    ini = max(0, np.argmax(voz)*fr - int(0.04*SR)); fim = (n - np.argmax(voz[::-1]))*fr + int(0.25*SR)
    keep=[]; i=np.argmax(voz); last=ini
    j=i
    while j<n:
        if not voz[j]:
            k=j
            while k<n and not voz[k]: k+=1
            dur=(k-j)/100
            if k<n and dur>max_pausa:
                cut_a=(j)*fr+int(alvo/2*SR); cut_b=k*fr-int(alvo/2*SR)
                seg=x[last:cut_a].copy(); f=int(0.01*SR); seg[-f:]*=np.linspace(1,0,f)
                keep.append(seg); last=cut_b
            j=k
        else: j+=1
    seg=x[last:fim].copy(); keep.append(seg)
    # crossfade 10 ms nas emendas
    out=keep[0]
    for s in keep[1:]:
        f=int(0.01*SR); s=s.copy(); s[:f]*=np.linspace(0,1,f); out=np.concatenate([out,s])
    out=np.concatenate([np.zeros(int(0.3*SR),np.float32),out])
    w=f'vo/{cid}.wav'
    from scipy.io import wavfile; wavfile.write(w,SR,(np.clip(out,-1,1)*32767).astype(np.int16))
    t=transcrever(w); json.dump(t,open(f'vo/{cid}_stt.json','w'),ensure_ascii=False)
    print(cid, f'{len(x)/SR:.1f}s -> {len(out)/SR:.1f}s |', t['text'][:2000])
for c in sys.argv[1:]: proc(c)
