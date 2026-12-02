"""Noites de Sossego · rodada 2 (padrão validado no geladinho e no ID Pet).

- Voz Jessica, pausas cortadas e ritmo acelerado (até 1,25×).
- Gancho escrito no topo (caixa branca, marca-texto lavanda) nos 3 primeiros segundos.
- Legenda simples: até 3 palavras por vez, entra com leve "pop".
- Produto na prática (capa, páginas, 3 transições, bônus, celular, preço) e final com o produto + "Toque em Saiba mais".
- Sem logo ao longo do vídeo.
Uso: python3 v2.py N01 [N02 ...] [--so916]
"""
import sys, os, json, re, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from nds import *
from especiais import transicoes, numero_celula
from montar import audio as _audio_v1, pcm, lufs_norm, sfx, layout
from v2_roteiros import ROT, NUMS
from v2_cenas import CENAS

VO = f'{R}/vo2'; OUT2 = f'{R}/out2'; os.makedirs(OUT2, exist_ok=True)
INTER_XB = '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
INTER_B = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'
INTER_BL = '/usr/share/fonts/opentype/inter/Inter-Black.otf'
LAV_TXT = (201, 196, 245)


# ------------------------------------------------------------------ voz

def voz(cid, wpm_alvo=198, tempo_max=1.25):
    """Narração sem respiros e no ritmo acelerado. Devolve (arquivo wav, palavras [(texto, ini, fim)])."""
    d = json.load(open(f'{VO}/{cid}_ts.json')); al = d['alignment']; txt = d['texto']
    ch, cs, ce = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
    ws = []; cur = ''; s0 = None
    for c, a, b in zip(ch, cs, ce):
        if c.isspace():
            if cur: ws.append([cur, s0, e0]); cur = ''
        else:
            if not cur: s0 = a
            cur += c; e0 = b
    if cur: ws.append([cur, s0, e0])
    x = np.frombuffer(run(['ffmpeg', '-v', 'error', '-i', f'{VO}/{cid}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], binario=True).stdout, np.float32).copy()
    fr = SR // 100; n = len(x) // fr
    db = 20 * np.log10(np.sqrt((x[:n * fr].reshape(n, fr) ** 2).mean(1)) + 1e-9)
    quieto = db < -45
    cortes = []; i = 0
    while i < n:
        if quieto[i]:
            j = i
            while j < n and quieto[j]: j += 1
            if (j - i) / 100 > 0.16 and i > 0 and j < n: cortes.append((i / 100 + 0.045, j / 100 - 0.045))
            i = j
        else: i += 1
    partes = []; last = 0.0
    for a, b in cortes:
        seg = x[int(last * SR):int(a * SR)].copy(); f = int(0.006 * SR)
        if len(seg) > 2 * f: seg[-f:] *= np.linspace(1, 0, f)
        partes.append(seg); last = b
    partes.append(x[int(last * SR):])
    for k in range(1, len(partes)):
        f = int(0.006 * SR)
        if len(partes[k]) > 2 * f: partes[k][:f] *= np.linspace(0, 1, f)
    y = np.concatenate(partes)
    ini = max(0.0, ws[0][1] - 0.03); y = y[int(ini * SR):]

    def novo(t):
        r = sum(b - a for a, b in cortes if b <= t) + sum(t - a for a, b in cortes if a < t < b)
        return t - r - ini
    dur = len(y) / SR
    tempo = round(min(tempo_max, max(1.0, wpm_alvo / (len(ws) / dur * 60))), 3)
    p = f'{TMP}/_v2.f32'; y.astype(np.float32).tofile(p)
    z = np.frombuffer(run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', p, '-af', f'atempo={tempo}', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                          binario=True).stdout, np.float32).copy()
    lead = 0.12
    z = np.concatenate([np.zeros(int(lead * SR), np.float32), z])
    out = [(w, novo(a) / tempo + lead, novo(b) / tempo + lead) for w, a, b in ws]
    wav = f'{TMP}/{cid}_voz.wav'
    from scipy.io import wavfile; wavfile.write(wav, SR, (np.clip(z, -1, 1) * 32767).astype(np.int16))
    print(f'  voz: {len(ws)} palavras, {len(cortes)} pausas cortadas, ritmo {tempo}x → {len(z) / SR:.1f}s ({len(ws) / (len(z) / SR) * 60:.0f} ppm)')
    return wav, numeros(out)


def numeros(ws):
    """Fala por extenso → algarismos na legenda (junta as palavras)."""
    out = []; i = 0
    while i < len(ws):
        ok = False
        for frase, dig in NUMS:
            p = frase.split(); k = len(p)
            seg = ws[i:i + k]
            if len(seg) == k and [norm(w[0]) for w in seg] == [norm(x) for x in p]:
                fim = re.sub(r'^.*?([.,!?:]*)$', r'\1', seg[-1][0])
                out.append((dig + fim, seg[0][1], seg[-1][2])); i += k; ok = True; break
        if not ok: out.append(tuple(ws[i])); i += 1
    return out


# ------------------------------------------------------------------ peças de texto

def gancho_png(txt, size=58, max_larg=940):
    """Caixa branca arredondada, texto Azul Noturno, trecho entre ** com marca-texto lavanda (padrão validado)."""
    while size > 40:
        f1, f2 = ImageFont.truetype(INTER_B, size), ImageFont.truetype(INTER_BL, size)
        d0 = ImageDraw.Draw(Image.new('RGBA', (10, 10)))
        lw = max(sum(d0.textlength(p.strip('*'), font=f2 if p.startswith('**') else f1) for p in re.split(r'(\*\*[^*]+\*\*)', ln) if p) for ln in txt.split('\n'))
        if lw + 74 <= max_larg: break
        size -= 2
    f_reg, f_hi = ImageFont.truetype(INTER_B, size), ImageFont.truetype(INTER_BL, size)
    linhas = []
    for raw in txt.split('\n'):
        partes = re.split(r'(\*\*[^*]+\*\*)', raw)
        linhas.append([(p.strip('*'), p.startswith('**')) for p in partes if p])
    tmp = ImageDraw.Draw(Image.new('RGBA', (10, 10)))
    lh = int(size * 1.3)
    larg = [sum(tmp.textlength(t, font=f_hi if h else f_reg) for t, h in ln) for ln in linhas]
    bw, bh = int(max(larg) + 74), int(lh * len(linhas) + 40)
    im = Image.new('RGBA', (bw + 60, bh + 60), (0, 0, 0, 0))
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((30, 38, 30 + bw, 38 + bh), 30, fill=(20, 20, 40, 80))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    d = ImageDraw.Draw(im); d.rounded_rectangle((30, 30, 30 + bw, 30 + bh), 30, fill=(255, 255, 255, 248))
    for k, ln in enumerate(linhas):
        x = 30 + (bw - larg[k]) / 2; ty = 30 + 18 + k * lh
        for t, h in ln:
            f = f_hi if h else f_reg; tw = d.textlength(t, font=f)
            if h:
                mk = Image.new('RGBA', (int(tw + 18), int(size * 0.6)), C['lav'] + (255,)).rotate(-1.1, expand=True, resample=Image.BICUBIC)
                im.alpha_composite(mk, (int(x - 9), int(ty + size * 0.56)))
            d.text((x, ty), t, font=f, fill=C['azul'])
            x += tw
    return im


def legenda(txt, chave):
    """Legenda simples: branca, contorno escuro, palavra-chave em lavanda."""
    f = ImageFont.truetype(INTER_XB, 64)
    toks = txt.split(); tmp = ImageDraw.Draw(Image.new('RGBA', (10, 10)))
    larg = sum(tmp.textlength(t, font=f) for t in toks) + tmp.textlength(' ', font=f) * (len(toks) - 1)
    im = Image.new('RGBA', (int(larg) + 60, 120), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ds = ImageDraw.Draw(sh)
    x = 30
    for t in toks:
        ds.text((x + 2, 26), t, font=f, fill=(0, 0, 0, 150), stroke_width=6, stroke_fill=(0, 0, 0, 150))
        x += tmp.textlength(t + ' ', font=f)
    out = Image.new('RGBA', im.size, (0, 0, 0, 0)); out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(5)))
    d = ImageDraw.Draw(out); x = 30
    for t in toks:
        cor = LAV_TXT if norm(t) in chave else (255, 255, 255)
        d.text((x, 20), t, font=f, fill=cor, stroke_width=6, stroke_fill=(18, 18, 26))
        x += tmp.textlength(t + ' ', font=f)
    return out.crop(out.getbbox())


def grupos_legenda(ws, ate):
    gs = []; cur = []
    for w in ws:
        if w[1] >= ate: break
        if cur and w[1] - cur[-1][2] > 0.35: gs.append(cur); cur = []
        cur.append(w)
        txt = ' '.join(x[0] for x in cur)
        if len(cur) >= 3 or w[0][-1] in '.,!?:' or len(txt) > 17: gs.append(cur); cur = []
    if cur: gs.append(cur)
    # não deixa artigo/preposição sozinho no fim do grupo
    for k in range(len(gs) - 1):
        if len(gs[k]) > 1 and norm(gs[k][-1][0]) in FRACAS and gs[k][-1][0][-1] not in '.,!?:':
            gs[k + 1].insert(0, gs[k].pop())
    out = []
    for k, g in enumerate(gs):
        a = g[0][1] - 0.03
        b = gs[k + 1][0][1] - 0.02 if k + 1 < len(gs) else g[-1][2] + 0.35
        out.append((' '.join(x[0] for x in g), a, min(b, g[-1][2] + 0.45, ate)))
    return out


def adesivo(txt1='Toque em', txt2='Saiba mais'):
    """Figurinha final (padrão validado), nas cores da marca."""
    c = Image.new('RGBA', (W, 430), (0, 0, 0, 0))
    f = ImageFont.truetype(INTER_BL, 112); d = ImageDraw.Draw(c)
    for t, y in ((txt1, 40), (txt2, 175)):
        tw = d.textlength(t, font=f)
        sh = Image.new('RGBA', c.size, (0, 0, 0, 0))
        ImageDraw.Draw(sh).text(((W - tw) / 2 + 6, y + 10), t, font=f, fill=(20, 20, 50, 150), stroke_width=14, stroke_fill=(20, 20, 50, 150))
        c.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)))
        d.text(((W - tw) / 2, y), t, font=f, fill=C['creme'], stroke_width=12, stroke_fill=C['azul'])
    fs = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
    for (x, y, s) in [(110, 40, 54), (930, 20, 44), (950, 300, 54), (90, 290, 40)]:
        d.text((x, y), '✦', font=ImageFont.truetype(fs, s), fill=C['lav'], stroke_width=3, stroke_fill=C['azul'])
    return c.rotate(-3, resample=Image.BICUBIC, expand=False)


def chip(txt, tam=44):
    t = desenha_texto(txt, ImageFont.truetype(INTER_XB, tam), C['azul'], C['lavf'])
    return cartao(t, C['creme'], raio=40, padx=30, pady=10, alpha=245)


# ------------------------------------------------------------------ produto na prática

def produto(kind, fmt, t0, t1, q, extra=None):
    """Camadas de uma etapa do produto (sobre fundo desfocado + véu creme)."""
    cam = []; sf = []
    sc = 1.0 if fmt == '916' else 0.7
    cy = 860 if fmt == '916' else 560
    if kind == 'capa':
        pc = capa('protocolo', int(560 * sc))
        cam.append(Camada(pc, 0, cy - pc.height // 2, t0, t1, fin=0.35, dy=50, cx=True, escala0=0.85)); sf.append((t0, 'pop'))
    elif kind == 'paginas':
        for k, n in enumerate([5, 8, 10, 3]):
            p = pagina(n, int(440 * sc)).rotate([-9, -3, 3, 9][k], resample=Image.BICUBIC, expand=True)
            x = int(W / 2 - p.width / 2 + [-180, -60, 60, 180][k] * sc)
            cam.append(Camada(p, x, cy - p.height // 2 + [30, 6, 6, 30][k], t0 + 0.12 * k, t1, fin=0.25, dy=50)); sf.append((t0 + 0.12 * k, 'tap'))
    elif kind == 'transicoes':
        ims, lado, gap = transicoes(fmt)
        x0 = (W - (7 * lado + 6 * gap)) // 2 - 10; yc = cy - 90
        for i, im in enumerate(ims):
            cam.append(Camada(im, x0 + i * (lado + gap), yc, t0 + 0.08 * i, t1, fin=0.22, dy=30, escala0=0.7)); sf.append((t0 + 0.08 * i, 'tap'))
        for nome, i0, i1, cor in [('Preparar', 0, 3, C['lavf']), ('Transferir', 3, 5, C['ser']), ('Consolidar', 5, 7, (176, 146, 90))]:
            ta = t0 + 0.6
            if extra and nome.lower() in extra: ta = max(t0, q(extra[nome.lower()]) - 0.05)
            t = desenha_texto(nome, fonte('ExtraBold', 40 if (i1 - i0) > 2 else 34), cor, cor)
            xc = x0 + i0 * (lado + gap) + ((i1 - i0) * (lado + gap) - gap) // 2 + 10
            cam.append(Camada(t, xc - t.width // 2, yc + lado + 40, ta, t1, fin=0.2))
        tt = desenha_texto('Método das **3 Transições**', fonte('ExtraBold', 60), C['azul'], C['lavf'], largura=900)
        cam.append(Camada(tt, 0, yc - tt.height - 40, t0, t1, cx=True))
    elif kind == 'bonus':
        bw = int(290 * sc); xs = [W // 2 - int(1.5 * bw) - 40, W // 2 - bw // 2, W // 2 + bw // 2 + 40]
        momentos = extra or [t0, t0 + 0.35, t0 + 0.7]
        for k, nm in enumerate(('diario', 'checklist', 'mapa')):
            ta = momentos[k] if isinstance(momentos[k], float) else q(momentos[k]) - 0.05
            im = capa(nm, bw)
            cam.append(Camada(im, xs[k] - 20, cy - im.height // 2 + (40 if k == 1 else 0), ta, t1, fin=0.28, dy=40, escala0=0.85)); sf.append((ta, 'pop'))
        bt = desenha_texto('+ **3 bônus**', fonte('ExtraBold', 64), C['azul'], C['lavf'])
        cam.append(Camada(bt, 0, cy - int(330 * sc) - bt.height, t0, t1, cx=True))
    elif kind == 'celular':
        p = pagina(3, int(500 * sc)); ph = Image.new('RGBA', (p.width + 20, p.height + 20), (0, 0, 0, 0)); d = ImageDraw.Draw(ph)
        d.rounded_rectangle((0, 0, ph.width - 1, ph.height - 1), 56, fill=(34, 36, 48, 255)); ph.alpha_composite(p, (10, 10))
        mk = Image.new('L', ph.size, 0); ImageDraw.Draw(mk).rounded_rectangle((0, 0, ph.width - 1, ph.height - 1), 56, fill=255)
        ph.putalpha(Image.fromarray(np.minimum(np.asarray(ph.split()[3]), np.asarray(mk))))
        cam.append(Camada(ph, 0, cy - ph.height // 2, t0, t1, fin=0.35, dy=60, cx=True))
    elif kind in ('final', 'preco'):
        pc = capa('protocolo', int(440 * sc)); bs = [capa(n, int(230 * sc)) for n in ('diario', 'checklist', 'mapa')]
        ytop = (cy - int(430 * sc)) if fmt == '916' else cy - 330
        cam.append(Camada(bs[0], W // 2 - int(400 * sc), ytop + int(180 * sc), t0 + 0.12, t1, fin=0.3))
        cam.append(Camada(bs[2], W // 2 + int(170 * sc), ytop + int(180 * sc), t0 + 0.2, t1, fin=0.3))
        cam.append(Camada(pc, 0, ytop, t0, t1, fin=0.35, cx=True, escala0=0.88)); sf.append((t0, 'pop'))
        if kind == 'preco':
            pr = desenha_texto('R$ 19,90', fonte('Black', int(170 * sc)), C['azul'], C['azul'])
            tp = q(extra) if isinstance(extra, str) else t0 + 0.3
            cam.append(Camada(pr, 0, ytop + pc.height - 30, max(t0, tp - 0.1), t1, fin=0.25, dy=0, cx=True, escala0=0.6)); sf.append((max(t0, tp - 0.1), 'pop'))
    return cam, sf


# ------------------------------------------------------------------ montagem

def montar(cid, fmts=('916', '45')):
    print(cid, flush=True)
    rot = ROT[cid]; spec = CENAS[cid]
    wav, ws = voz(cid)
    q = lambda f: quando(ws, f) if isinstance(f, str) else float(f)
    fim_fala = ws[-1][2]
    T = round((fim_fala + 1.7) * FPS) / FPS
    t_cta = q(spec['cta'])
    cenas = spec['cenas']
    cenas_t = [0.0] + [q(a) - 0.03 for a, _, _ in cenas[1:]]
    # base
    fr = [round(t * FPS) for t in cenas_t] + [round(T * FPS)]
    segs = []
    for k, (anc, tipo, a) in enumerate(cenas):
        dur = (fr[k + 1] - fr[k]) / FPS; out = f'{TMP}/{cid}_v2s{k:02d}.mp4'
        if tipo == 'A': seg_anim(a['id'], a.get('ss', 0.5), dur, out)
        elif tipo == 'S': seg_still(a['id'], dur, out, kb=a.get('kb', 'in'), v=a.get('v', 'a'), z=a.get('z', (1.0, 1.08)))
        elif tipo == 'PROD': seg_still(a.get('bg', 'R07'), dur, out, kb='in', blur=22, z=(1.0, 1.06))
        elif tipo == 'GRID': seg_grade(a['ids'], dur, out)
        elif tipo == 'PHONE': seg_celular(dur, out, ss=a.get('ss', 0.0))
        segs.append(out)
    lst = f'{TMP}/{cid}_v2lista.txt'; open(lst, 'w').write(''.join(f"file '{s}'\n" for s in segs))
    base = f'{TMP}/{cid}_v2base.mp4'
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', base])

    for fmt in fmts:
        Lg = layout(fmt); hh = Lg['h']; off = Lg['off']
        cam = []; sf = []
        # véu creme nas cenas de produto
        for k, (anc, tipo, a) in enumerate(cenas):
            if tipo == 'PROD':
                veu = Image.new('RGBA', (W, hh), C['creme'] + (int(255 * 0.82),))
                cam.append(Camada(veu, 0, 0, cenas_t[k], (cenas_t[k + 1] if k + 1 < len(cenas) else T + 1), fin=0.0, fout=0.0, dy=0))
        # etapas do produto
        prods = spec.get('produto', [])
        tp = [q(a) - 0.04 for a, _, _ in prods]
        for k, (a, kind, extra) in enumerate(prods):
            t0 = tp[k]
            # vai até a próxima etapa ou até a cena mudar para fora do produto
            prox = [t for t in (tp[k + 1:] + [c for c in cenas_t if c > t0 + 0.05]) if t > t0 + 0.05]
            t1 = min(prox) if prox else T + 1
            if kind in ('final', 'preco') and k == len(prods) - 1: t1 = T + 1
            c, s = produto(kind, fmt, t0, t1, q, extra)
            for cc in c: cc.y -= 0 if fmt == '916' else 0
            cam += c; sf += s
        # extras: números da grade, chips dos perfis, moldura do celular
        for a, b in spec.get('grades', []):
            g0, g1 = q(a) - 0.03 if isinstance(a, str) else a, q(b) - 0.03
            for k, (x, y) in enumerate([(36, 520), (584, 520), (36, 992), (584, 992)]):
                im = numero_celula(k + 1); yy = y - off
                cam.append(Camada(im, x, yy if yy >= 10 else 10, g0 + 0.18 * k + 0.1, g1, fin=0.2, dy=0, escala0=0.6)); sf.append((g0 + 0.18 * k + 0.1, 'tap'))
        for a, b, txt in spec.get('chips', []):
            t0, t1 = q(a) - 0.03, q(b) - 0.05
            im = chip(txt, spec.get('chip_tam', 44)); cam.append(Camada(im, 0, (300 if fmt == '916' else 40), t0, t1, cx=True, escala0=0.9)); sf.append((t0, 'pop'))
        if spec.get('phone'):
            a = spec['phone']; t0 = q(a) - 0.03
            cam.append(Camada(moldura_celular().crop((0, off, W, off + hh)), 0, 0, t0, T + 1, fin=0, fout=0, dy=0))
        # gancho escrito
        g = gancho_png(rot['gancho'], size=66 if fmt == '916' else 58)
        cam.append(Camada(g, 0, (220 if fmt == '916' else 40), 0.0, spec.get('gancho_fim', 3.3), fin=0.0, fout=0.25, cx=True))
        # legenda simples
        chave = {norm(x) for x in spec.get('chave', [])}
        yb = 1330 if fmt == '916' else 1060
        for txt, a, b in grupos_legenda(ws, t_cta + spec.get('leg_extra', 0.0)):
            if b - a < 0.08: continue
            im = legenda(txt, chave)
            cam.append(Camada(im, 0, yb - im.height // 2, a, b, fin=0.09, fout=0.0, dy=0, cx=True, escala0=0.88))
        # final: adesivo "Toque em Saiba mais"
        ad = adesivo(*spec.get('adesivo', ('Toque em', 'Saiba mais')))
        ad = ad.resize((int(ad.width * 0.84), int(ad.height * 0.84)), Image.LANCZOS)
        ya = (1400 if fmt == '916' else 1085) - ad.height // 2
        cam.append(Camada(ad, 0, ya, t_cta, T + 1, fin=0.3, dy=40, escala0=0.7, cx=True)); sf.append((t_cta, 'pop'))
        # áudio
        aw = mix(cid, wav, ws, T, fim_fala, t_cta, spec.get('musica'), sf, spec.get('fx', []), q)
        nome = f'{OUT2}/NDS_{cid}_{"9x16" if fmt == "916" else "4x5"}_v2.mp4'
        vf = f'crop=1080:{hh}:0:{off}' if fmt != '916' else 'null'
        dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', base, '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
        enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'1080x{hh}', '-r', str(FPS), '-i', '-', '-i', aw,
                                '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
                                '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', nome], stdin=subprocess.PIPE)
        nb = 1080 * hh * 3; i = 0
        while True:
            raw = dec.stdout.read(nb)
            if len(raw) < nb: break
            f = np.frombuffer(raw, np.uint8).reshape(hh, 1080, 3).astype(np.float32) / 255
            enc.stdin.write((np.clip(compor(f, cam, i / FPS), 0, 1) * 255 + 0.5).astype(np.uint8).tobytes()); i += 1
        enc.stdin.close(); enc.wait(); dec.wait()
        print(f'  ok {os.path.basename(nome)} {i / FPS:.1f}s', flush=True)


def mix(cid, wav, ws, T, fim_fala, t_cta, musica, sfxs, fxs, q):
    voz_ = pcm(wav); voz_ = lufs_norm(voz_, -14.0)
    n = int(T * SR); v = np.zeros(n, np.float32); v[:min(n, len(voz_))] = voz_[:n]; mixa = v.copy()
    if musica:
        m = pcm(f'{R}/mus/{musica}.mp3'); xf = int(1.5 * SR); loop = m.copy()
        while len(loop) < n + SR:
            loop = np.concatenate([loop[:-xf], loop[-xf:] * np.linspace(1, 0, xf) + m[:xf] * np.linspace(0, 1, xf), m[xf:]])
        loop = lufs_norm(loop[:n], -14.0)
        g = np.full(n, -19.0); g[int(fim_fala * SR):] = -13.0
        k = int(0.3 * SR); g = np.convolve(g, np.ones(k) / k, mode='same')
        env = 10 ** (g / 20); fi, fo = int(0.3 * SR), int(1.2 * SR); env[:fi] *= np.linspace(0, 1, fi); env[-fo:] *= np.linspace(1, 0, fo)
        mixa += loop * env
    for t, tipo in sfxs:
        s = sfx(tipo) * (0.07 if tipo == 'pop' else 0.05); i = int(t * SR)
        if 0 <= i < n: mixa[i:i + len(s)] += s[:n - i]
    # efeitos de cena (choro curto do take, etc.)
    for tid, ss, dur, a, ganho in fxs:
        arq = arq_anim(tid); t = q(a)
        s = np.frombuffer(run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-t', str(dur), '-i', arq, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], binario=True).stdout, np.float32).copy()
        f = int(0.15 * SR); s[:f] *= np.linspace(0, 1, f); s[-f:] *= np.linspace(1, 0, f)
        i = int(t * SR); mixa[i:i + len(s)] += s[:n - i] * ganho
    p = f'{TMP}/{cid}_mix2.f32'; mixa.astype(np.float32).tofile(p)
    out = f'{TMP}/{cid}_mix2.wav'
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', p, '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1:LRA=11', '-ar', str(SR), '-ac', '2', out])
    return out


if __name__ == '__main__':
    fm = ('916',) if '--so916' in sys.argv else ('916', '45')
    for c in [a for a in sys.argv[1:] if not a.startswith('--')]: montar(c, fm)
