"""Montagem dos criativos (usa nds.py). Uso: python3 montar.py B01 [B03 ...] [--so916]"""
import sys, os, json, math, subprocess
import numpy as np
from PIL import Image, ImageDraw
from nds import *
from roteiros import SPEC

MUS = f'{R}/mus'


def layout(fmt):
    if fmt == '916':
        return dict(h=H, off=0, titulo_y=300, card_base=1215, leg_base=1395, canto=(W - 64 - 76, 236), relogio_cy=760, caixa_y=250, ciclo_y=250, centro=960)
    return dict(h=1350, off=285, titulo_y=110, card_base=860, leg_base=1010, canto=(W - 54 - 64, 40), relogio_cy=475, caixa_y=60, ciclo_y=40, centro=675)


# ------------------------------------------------------------------ áudio

def pcm(f, sr=SR):
    return np.frombuffer(run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], binario=True).stdout, np.float32).copy()


def lufs_norm(x, alvo):
    p = f'{TMP}/_ln.f32'; x.astype(np.float32).tofile(p)
    r = run(['ffmpeg', '-v', 'info', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', p, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'])
    import re as _re
    m = _re.findall(r'I:\s+(-?[\d.]+) LUFS', r.stderr); i = float(m[-1]) if m else -20
    return x * 10 ** ((alvo - i) / 20)


def sfx(tipo):
    n = int(0.12 * SR); t = np.arange(n) / SR
    if tipo == 'tique':
        y = (np.random.default_rng(3).standard_normal(n) * np.exp(-t / 0.004) * 0.6 + np.sin(2 * np.pi * 3200 * t) * np.exp(-t / 0.006))
    elif tipo == 'pop':
        f = 900 - 500 * t / t[-1]; y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.035)
    else:  # tap
        y = np.sin(2 * np.pi * 1500 * t) * np.exp(-t / 0.012) + np.random.default_rng(5).standard_normal(n) * np.exp(-t / 0.002) * 0.3
    return (y / np.abs(y).max()).astype(np.float32)


def audio(cid, spec, ws, T, fim_fala, inicio_final):
    voz = pcm(f'{R}/vo/{cid}.wav'); voz = lufs_norm(voz, -14.0)
    n = int(T * SR); v = np.zeros(n, np.float32); v[:min(n, len(voz))] = voz[:n]
    mix = v.copy()
    if spec.get('musica'):
        m = pcm(f'{MUS}/{spec["musica"]}.mp3'); xf = int(1.5 * SR)
        loop = m.copy()
        while len(loop) < n + SR:
            a = loop[-xf:] * np.linspace(1, 0, xf); b = m[:xf] * np.linspace(0, 1, xf)
            loop = np.concatenate([loop[:-xf], a + b, m[xf:]])
        loop = loop[:n]; loop = lufs_norm(loop, -14.0)
        # envelope: −21 dB sob a voz, −15 dB nas pausas longas e na tela final
        fala = np.zeros(n, bool)
        for _, s, e in ws: fala[int(max(0, s - 0.15) * SR):int((e + 0.35) * SR)] = True
        g = np.where(fala, -21.0, -16.0); g[int(inicio_final * SR):] = np.minimum(g[int(inicio_final * SR):], -21.0)
        g[int(fim_fala * SR):] = -13.0
        k = int(0.35 * SR); g = np.convolve(g, np.ones(k) / k, mode='same')
        env = 10 ** (g / 20) * spec.get('musica_ganho', 1.0)
        fi, fo = int(0.5 * SR), int(1.6 * SR)
        env[:fi] *= np.linspace(0, 1, fi); env[-fo:] *= np.linspace(1, 0, fo)
        mix += loop * env
    for t, tipo in spec.get('_sfx', []):
        s = sfx(tipo) * (0.11 if tipo == 'tique' else 0.08); i = int(t * SR)
        if 0 <= i < n: mix[i:i + len(s)] += s[:n - i]
    p = f'{TMP}/{cid}_mix.f32'; mix.astype(np.float32).tofile(p)
    wav = f'{TMP}/{cid}_mix.wav'
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', p, '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1:LRA=11',
         '-ar', str(SR), '-ac', '2', wav])
    return wav


# ------------------------------------------------------------------ base

def base(cid, spec, ws, cenas_t, T):
    segs = []
    fr = [round(t * FPS) for t in cenas_t] + [round(T * FPS)]
    for k, (anc, tipo, arg) in enumerate(spec['cenas']):
        dur = (fr[k + 1] - fr[k]) / FPS
        out = f'{TMP}/{cid}_s{k:02d}.mp4'
        a = dict(arg) if isinstance(arg, dict) else {}
        if tipo == 'A': seg_anim(a['id'], a.get('ss', 0.5), dur, out)
        elif tipo == 'S': seg_still(a['id'], dur, out, kb=a.get('kb', 'in'), v=a.get('v', 'a'), z=a.get('z', (1.0, 1.08)), blur=a.get('blur', 0))
        elif tipo == 'GRID': seg_grade(a['ids'], dur, out)
        elif tipo == 'PHONE': seg_celular(dur, out, ss=a.get('ss', 0.0))
        else: seg_cor(dur, out, a.get('cor', C['creme']))
        segs.append(out)
    lst = f'{TMP}/{cid}_lista.txt'; open(lst, 'w').write(''.join(f"file '{s}'\n" for s in segs))
    b = f'{TMP}/{cid}_base.mp4'
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', b])
    return b


# ------------------------------------------------------------------ camadas do criativo

class CamadaVideo(Camada):
    """Janela de vídeo (picture-in-picture) com cantos arredondados."""
    def __init__(self, tid, ss, x, y, w, h, t0, t1):
        n = round((t1 - t0) * FPS) + 2
        raw = run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', arq_anim(tid), '-an', '-vf', f'scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},fps={FPS}',
                   '-frames:v', str(n), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], binario=True).stdout
        self.fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3).astype(np.float32) / 255
        mk = Image.new('L', (w, h), 0); ImageDraw.Draw(mk).rounded_rectangle((0, 0, w - 1, h - 1), 28, fill=255)
        borda = Image.new('L', (w, h), 0); ImageDraw.Draw(borda).rounded_rectangle((0, 0, w - 1, h - 1), 28, outline=255, width=8)
        self.mask = np.asarray(mk, np.float32)[..., None] / 255; self.bd = np.asarray(borda, np.float32)[..., None] / 255
        super().__init__(Image.new('RGBA', (w, h)), x, y, t0, t1, fin=0.2, fout=0.2, dy=24)

    def imagem(self, t):
        i = min(len(self.fr) - 1, max(0, int((t - self.t0) * FPS)))
        rgb = self.fr[i] * (1 - self.bd) + self.bd  # borda branca
        return np.concatenate([rgb, self.mask], axis=2)


def camadas(cid, spec, ws, fmt, cenas_t, T, ini_final):
    Lg = layout(fmt); hh = Lg['h']; off = Lg['off']
    q = lambda f: quando(ws, f) if isinstance(f, str) else float(f)
    out = []; sfxs = []

    # véu creme para criativos gráficos (fundo desfocado)
    if spec.get('veu'):
        veu = Image.new('RGBA', (W, hh), C['creme'] + (int(255 * spec['veu']),))
        out.append(Camada(veu, 0, 0, 0, ini_final + 0.1, fin=0, fout=0, dy=0))

    # extras específicos (desenhados por trás do texto)
    import especiais
    e, s = especiais.gerar(cid, spec, fmt, Lg, q, T, ini_final)
    out += e; sfxs += s

    # título de abertura
    y = Lg['titulo_y']
    for k, item in enumerate(spec['titulo']):
        txt, t0 = item[0], item[1]
        im = titulo(txt, spec.get('titulo_estilo', 'branco'), tam=item[2] if len(item) > 2 else spec.get('titulo_tam', 80))
        out.append(Camada(im, 0, y - 30, t0, spec.get('titulo_fim', 3.3), fin=0.22 if t0 else 0.0, fout=0.3, cx=True))
        y += im.height - 40

    # cartões de destaque
    cards = spec.get('cards', [])
    tcards = [q(a) for a, _ in cards]
    for k, (a, txt) in enumerate(cards):
        t0 = tcards[k]; t1 = min(t0 + spec.get('card_dur', 3.4), (tcards[k + 1] - 0.08) if k + 1 < len(cards) else 1e9, ini_final)
        im = destaque(txt)
        out.append(Camada(im, 0, Lg['card_base'] - im.height, t0, t1, cx=True, escala0=0.92))
        sfxs.append((t0, 'pop'))

    # relógios
    for a, b, txt in spec.get('relogios', []):
        t0, t1 = q(a) - 0.12, q(b) - 0.05
        im = relogio(txt); out.append(Camada(im, 0, Lg['relogio_cy'] - im.height // 2, t0, t1, fin=0.08, fout=0.1, dy=0, cx=True))
        sfxs.append((t0 + 0.02, 'tique'))

    # degradê escuro suave atrás da legenda branca (contraste em cenas claras)
    if spec.get('legenda', 'branco') == 'branco':
        hgr = 520; a = np.zeros((hgr, W, 4), np.uint8)
        perfil = np.clip(np.sin(np.linspace(0, np.pi, hgr)) * 1.15, 0, 1) ** 1.4 * 0.42
        a[..., 3] = (perfil[:, None] * 255).astype(np.uint8)
        fim_gr = min(ini_final, q(spec['phone'][0]) - 0.04) if spec.get('phone') else ini_final
        cam_gr = Camada(Image.fromarray(a, 'RGBA'), 0, Lg['leg_base'] - hgr + 110, 0.0, fim_gr, fin=0.3, fout=0.15, dy=0)
        out.append(cam_gr)

    # legendas (somem na tela final)
    if spec.get('legenda', 'branco') != 'nenhuma':
        hl = {norm(x) for x in spec.get('hl', [])}
        corte_leg = min(ini_final, q(spec['seta'][0]) - 0.05) if spec.get('seta') else ini_final
        bl = blocos_legenda([w for w in ws if w[1] < corte_leg - 0.05], max_chars=spec.get('leg_chars', 40))
        for txt, t0, t1 in bl:
            t1 = min(t1, corte_leg)
            if t1 - t0 < 0.12: continue
            est = spec.get('legenda', 'branco')
            if spec.get('phone') and est == 'branco':
                pa, pb = q(spec['phone'][0]) - 0.1, q(spec['phone'][1])
                if t0 < pb and t1 > pa: est = 'cartao'
            im = legenda_img(txt, est, hl)
            out.append(Camada(im, 0, Lg['leg_base'] - im.height, t0, t1, fin=0.1, fout=0.08, dy=10, cx=True))

    # símbolo da marca no canto (educativos e comerciais)
    if spec.get('simbolo'):
        out.append(Camada(simbolo(76 if fmt == '916' else 64), Lg['canto'][0], Lg['canto'][1], T * 0.45, ini_final, fin=0.5))

    # tela final
    if spec.get('final', True):
        for im, x, y, atraso in tela_final(spec.get('final_txt', 'Descubra o **perfil de sono** do seu bebê'), h=hh, comercial=spec.get('comercial', False),
                                             botao_txt=spec.get('botao', 'Fazer o teste gratuito →')):
            out.append(Camada(im, x, y, ini_final + atraso, T + 1, fin=0.35 if atraso else 0.28, fout=0, dy=26 if atraso else 0))
        sfxs.append((ini_final + 0.3, 'pop'))
    return out, sfxs


# ------------------------------------------------------------------ montagem

def montar(cid, fmts=('916', '45')):
    spec = SPEC[cid]
    ws = palavras(cid, spec['roteiro'])
    q = lambda f: quando(ws, f) if isinstance(f, str) else float(f)
    fim_fala = ws[-1][2]
    T = round((fim_fala + spec.get('cauda', 2.2)) * FPS) / FPS
    ini_final = q(spec['cta']) - 0.1 if spec.get('final', True) else T + 1
    cenas_t = [0.0] + [q(a) - 0.04 for a, _, _ in spec['cenas'][1:]]
    if spec.get('final', True):
        spec['cenas'].append((spec['cta'], 'COR', {})); cenas_t.append(ini_final)
    b = base(cid, spec, ws, cenas_t, T)
    if spec.get('final', True): spec['cenas'].pop()
    for fmt in fmts:
        cams, sfxs = camadas(cid, spec, ws, fmt, cenas_t, T, ini_final)
        spec['_sfx'] = sfxs
        wav = audio(cid, spec, ws, T, fim_fala, ini_final)
        Lg = layout(fmt); hh = Lg['h']
        nome = f'{OUT}/NDS_{cid}_{"9x16" if fmt == "916" else "4x5"}_v1.mp4'
        vf = f'crop=1080:{hh}:0:{Lg["off"]}' if fmt != '916' else 'null'
        dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', b, '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
        enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'1080x{hh}', '-r', str(FPS), '-i', '-', '-i', wav,
                                '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
                                '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', nome], stdin=subprocess.PIPE)
        nb = 1080 * hh * 3; i = 0
        while True:
            raw = dec.stdout.read(nb)
            if len(raw) < nb: break
            fr = np.frombuffer(raw, np.uint8).reshape(hh, 1080, 3).astype(np.float32) / 255
            fr = compor(fr, cams, i / FPS)
            enc.stdin.write((np.clip(fr, 0, 1) * 255 + 0.5).astype(np.uint8).tobytes()); i += 1
        enc.stdin.close(); enc.wait(); dec.wait()
        print(f'  ok {os.path.basename(nome)} {i / FPS:.1f}s', flush=True)


if __name__ == '__main__':
    fm = ('916',) if '--so916' in sys.argv else ('916', '45')
    for c in [a for a in sys.argv[1:] if not a.startswith('--')]:
        print(c, flush=True); montar(c, fm)
