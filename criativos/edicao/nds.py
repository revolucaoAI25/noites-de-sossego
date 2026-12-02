"""Noites de Sossego · editor dos criativos em vídeo.

Etapas por criativo:
  1) narração preparada (vo/<ID>.wav) + transcrição (vo/<ID>_stt.json) alinhada ao roteiro (texto certo, tempo da fala);
  2) base: cenas cortadas na fala (vídeos Veo, stills com Ken Burns, grade 2×2, celular com o quiz), 30 fps;
  3) composição em Python (títulos, legendas, cartões, relógio, ciclo, telas finais, logo) sobre a base;
  4) áudio: voz −14 LUFS, trilha ~20 dB abaixo com ducking, efeitos discretos; saída 9:16 e 4:5.
"""
import json, os, re, subprocess, unicodedata, glob, math, difflib, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

R = os.environ.get('NDS_DIR', os.path.dirname(os.path.abspath(__file__)))
D = f'{R}/drive'
SITE = '/home/user/noites-de-sossego/public/img'
OUT = f'{R}/out'
TMP = f'{R}/tmp'
os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
W, H, FPS = 1080, 1920, 30
SR = 48000

C = dict(lav=(184, 185, 219), lavf=(142, 134, 200), lavc=(228, 227, 243), azul=(52, 59, 96), salv=(155, 183, 167),
         ser=(83, 125, 112), creme=(250, 246, 239), areia=(235, 221, 191), branco=(255, 255, 255))
FT = {k: f'{R}/fonts/Nunito-{k}.ttf' for k in ('ExtraBold', 'SemiBold', 'Black')}
INTER = '/usr/share/fonts/opentype/inter/Inter-Medium.otf'


def fonte(nome, tam):
    return ImageFont.truetype(FT.get(nome, nome), tam)


def run(cmd, binario=False):
    r = subprocess.run(cmd, capture_output=True, text=not binario)
    if r.returncode:
        err = r.stderr if not binario else r.stderr.decode('utf-8', 'replace')
        raise RuntimeError(' '.join(cmd[:8]) + '\n' + err[-1500:])
    return r


def norm(t):
    t = unicodedata.normalize('NFD', t.lower())
    return re.sub(r'[^a-z0-9$]', '', ''.join(c for c in t if unicodedata.category(c) != 'Mn'))


# ------------------------------------------------------------------ palavras (roteiro × fala)

def palavras(cid, roteiro):
    """Tokens do roteiro (texto exibido) com o tempo da fala, alinhados à transcrição."""
    stt = json.load(open(f'{R}/vo/{cid}_stt.json'))['words']
    sw = [w for w in stt if norm(w['text'])]
    toks = roteiro.split()
    a = [norm(t) for t in toks]
    b = [norm(w['text']) for w in sw]
    tempo = [None] * len(toks)
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == 'equal':
            for k in range(i2 - i1):
                tempo[i1 + k] = (sw[j1 + k]['start'], sw[j1 + k]['end'])
        elif op == 'replace':  # pares aproximados (ex.: "adormecer" × "dormecer")
            n, m = i2 - i1, j2 - j1
            s0, s1 = sw[j1]['start'], sw[j2 - 1]['end']
            lens = [max(1, len(a[i])) for i in range(i1, i2)]
            tot = sum(lens); acc = 0
            for k, L in enumerate(lens):
                tempo[i1 + k] = (s0 + (s1 - s0) * acc / tot, s0 + (s1 - s0) * (acc + L) / tot)
                acc += L
    # buracos: interpola entre vizinhos
    for i in range(len(toks)):
        if tempo[i] is None:
            j = i
            while j < len(toks) and tempo[j] is None: j += 1
            ini = tempo[i - 1][1] if i > 0 else (tempo[j][0] - 0.3 if j < len(toks) else 0.3)
            fim = tempo[j][0] if j < len(toks) else ini + 0.4 * (j - i)
            lens = [max(1, len(a[k])) for k in range(i, j)]; tot = sum(lens); acc = 0
            for k in range(i, j):
                L = lens[k - i]
                tempo[k] = (ini + (fim - ini) * acc / tot, ini + (fim - ini) * (acc + L) / tot); acc += L
    return [(t, s, e) for t, (s, e) in zip(toks, tempo)]


def quando(ws, frase, depois=0.0):
    """Início da frase (trecho do roteiro) na fala."""
    alvo = [norm(x) for x in frase.split() if norm(x)]
    for i in range(len(ws)):
        if ws[i][1] + 1e-3 < depois: continue
        ok = True; j = i
        for t in alvo:
            while j < len(ws) and not norm(ws[j][0]): j += 1
            if j >= len(ws) or norm(ws[j][0]) != t: ok = False; break
            j += 1
        if ok: return ws[i][1]
    raise KeyError(f'frase não encontrada: {frase}')


# ------------------------------------------------------------------ texto

def rich(txt, base, hl):
    """'a **b** c' -> lista de linhas, cada linha lista de (texto, cor)."""
    linhas = []
    for ln in txt.split('\n'):
        partes = re.split(r'(\*\*[^*]+\*\*)', ln)
        seg = []
        for p in partes:
            if not p: continue
            if p.startswith('**'): seg.append((p[2:-2], hl))
            else: seg.append((p, base))
        linhas.append(seg)
    return linhas


def quebra(txt, fnt, largura):
    """Quebra automática respeitando **destaques** (sem cortar dentro deles)."""
    out = []
    for ln in txt.split('\n'):
        protegido = re.sub(r'\*\*[^*]+\*\*', lambda m: m.group(0).replace(' ', '\x00'), ln)
        palavras_ = [p.replace('\x00', ' ') for p in protegido.split()]
        atual = ''
        for p in palavras_:
            cand = (atual + ' ' + p).strip()
            if fnt.getlength(cand.replace('**', '')) <= largura or not atual: atual = cand
            else: out.append(atual); atual = p
        out.append(atual)
    return '\n'.join(out)


def desenha_texto(txt, fnt, base, hl, largura=None, esp=1.12, sombra=None, contorno=0, cor_contorno=(0, 0, 0), align='c'):
    if largura: txt = quebra(txt, fnt, largura)
    linhas = rich(txt, base, hl)
    asc, desc = fnt.getmetrics(); lh = int((asc + desc) * esp)
    ws_ = [sum(fnt.getlength(t) for t, _ in ln) for ln in linhas]
    pad = 40
    Wt = int(max(ws_)) + 2 * pad; Ht = lh * len(linhas) + 2 * pad
    im = Image.new('RGBA', (Wt, Ht), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for k, ln in enumerate(linhas):
        x = pad + ((Wt - 2 * pad - ws_[k]) / 2 if align == 'c' else 0); y = pad + k * lh
        for t, cor in ln:
            d.text((x, y), t, font=fnt, fill=cor, stroke_width=contorno, stroke_fill=cor_contorno)
            x += fnt.getlength(t)
    if sombra:
        a = im.split()[3]
        sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); sh.putalpha(a.point(lambda v: int(v * sombra[1])))
        sh = sh.filter(ImageFilter.GaussianBlur(sombra[0]))
        base_im = Image.new('RGBA', im.size, (0, 0, 0, 0)); base_im.alpha_composite(sh, (0, sombra[2])); base_im.alpha_composite(im)
        im = base_im
    return im.crop(im.getbbox()) if im.getbbox() else im


def cartao(im_txt, fundo, raio=28, padx=44, pady=26, alpha=255, borda=None, sombra=True):
    w, h = im_txt.size[0] + 2 * padx, im_txt.size[1] + 2 * pady
    m = 30 if sombra else 0
    out = Image.new('RGBA', (w + 2 * m, h + 2 * m), (0, 0, 0, 0))
    if sombra:
        sh = Image.new('RGBA', out.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((m, m + 8, m + w, m + h + 8), raio, fill=(20, 20, 40, 70))
        out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    d = ImageDraw.Draw(out)
    d.rounded_rectangle((m, m, m + w - 1, m + h - 1), raio, fill=fundo + (alpha,), outline=borda[0] if borda else None, width=borda[1] if borda else 0)
    out.alpha_composite(im_txt, (m + padx, m + pady))
    return out


# ------------------------------------------------------------------ camadas

class Camada:
    """Imagem RGBA na tela de t0 a t1, com entrada (fade + subida) e saída (fade)."""
    def __init__(self, im, x, y, t0, t1, fin=0.18, fout=0.18, dy=18, cx=False, pulso=0.0, alpha=1.0, escala0=1.0):
        self.im = np.asarray(im.convert('RGBA'), dtype=np.float32) / 255.0
        self.w, self.h = im.size
        self.x = int((W - self.w) / 2) if cx == True else int(x)
        self.y, self.t0, self.t1, self.fin, self.fout, self.dy = int(y), t0, t1, fin, fout, dy
        self.pulso, self.alpha, self.escala0 = pulso, alpha, escala0
        self._src = im.convert('RGBA'); self._cache = {}

    def estado(self, t):
        if t < self.t0 or t > self.t1: return None
        a = 1.0; off = 0
        if self.fin and t < self.t0 + self.fin:
            p = (t - self.t0) / self.fin; e = 1 - (1 - p) ** 3; a = e; off = int(self.dy * (1 - e))
        if self.fout and t > self.t1 - self.fout:
            a = min(a, (self.t1 - t) / self.fout)
        return max(0.0, min(1.0, a)) * self.alpha, off

    def imagem(self, t):
        if self.escala0 != 1.0 and t < self.t0 + self.fin:
            p = (t - self.t0) / self.fin; e = 1 - (1 - p) ** 3; s = self.escala0 + (1 - self.escala0) * e
            k = round(s, 3)
            if k not in self._cache:
                w, h = max(1, int(self.w * k)), max(1, int(self.h * k))
                im = Image.new('RGBA', (self.w, self.h), (0, 0, 0, 0)); im.alpha_composite(self._src.resize((w, h), Image.LANCZOS), ((self.w - w) // 2, (self.h - h) // 2))
                self._cache[k] = np.asarray(im, dtype=np.float32) / 255.0
            return self._cache[k]
        return self.im


def compor(frame, camadas, t):
    for c in camadas:
        st = c.estado(t)
        if not st: continue
        a, off = st
        if a <= 0.003: continue
        img = c.imagem(t)
        x, y = c.x, c.y + off
        x0, y0 = max(0, x), max(0, y); x1, y1 = min(frame.shape[1], x + c.w), min(frame.shape[0], y + c.h)
        if x1 <= x0 or y1 <= y0: continue
        sub = img[y0 - y:y1 - y, x0 - x:x1 - x]
        al = sub[..., 3:4] * a
        reg = frame[y0:y1, x0:x1]
        frame[y0:y1, x0:x1] = reg * (1 - al) + sub[..., :3] * al
    return frame


# ------------------------------------------------------------------ fontes visuais (base)

def arq_still(tid, v='a'):
    f = glob.glob(f'{D}/01_stills/*/NDS_{tid}_still_{v}.jpg')
    if not f: raise FileNotFoundError(tid)
    return f[0]


def arq_anim(tid):
    f = glob.glob(f'{D}/02_videos_animados/NDS_{tid}_anim*.mp4')
    if not f: raise FileNotFoundError(tid)
    return f[0]


def dur_video(f):
    return float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).stdout)


def seg_anim(tid, ss, dur, out, crop=None):
    src = arq_anim(tid); disp = dur_video(src) - ss - 0.05
    vf = 'scale=1080:1920:flags=lanczos,setsar=1'
    if dur > disp:
        k = disp / dur
        if k >= 0.78: vf = f'setpts=PTS/{k:.4f},' + vf
        else: vf = f'setpts=PTS/0.8,tpad=stop_mode=clone:stop_duration={dur},' + vf
    run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{ss:.3f}', '-i', src, '-an', '-vf', vf + f',fps={FPS}', '-frames:v', str(round(dur * FPS)),
         '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', out])


def seg_still(tid, dur, out, kb='in', v='a', z=(1.0, 1.08), blur=0):
    src = arq_still(tid, v)
    n = round(dur * FPS)
    z0, z1 = z if kb in ('in', 'left', 'right', 'up') else (z[1], z[0])
    dx = {'left': -1, 'right': 1}.get(kb, 0)
    # imagem grande (2160 de largura) para o zoom não serrilhar; recorte central 9:16
    zexpr = f'{z0}+({z1}-{z0})*on/{max(1, n - 1)}'
    xexpr = f'(iw-iw/zoom)/2+{dx}*(iw-iw/zoom)/2*on/{max(1, n - 1)}*0.6'
    yexpr = '(ih-ih/zoom)/2'
    bl = f',gblur=sigma={blur}' if blur else ''
    run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', src, '-vf',
         f'scale=2160:-2:flags=lanczos,crop=2160:3840,zoompan=z=\'{zexpr}\':x=\'{xexpr}\':y=\'{yexpr}\':d={n}:s=1080x1920:fps={FPS}{bl},setsar=1',
         '-frames:v', str(n), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', out])


def seg_cor(dur, out, cor=C['creme']):
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'color=c=#{cor[0]:02x}{cor[1]:02x}{cor[2]:02x}:s=1080x1920:r={FPS}', '-frames:v', str(round(dur * FPS)),
         '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', out])


def seg_grade(ids, dur, out, ss=1.0):
    n = round(dur * FPS); ins = []; fl = []
    cw, ch = 532, 946
    for k, tid in enumerate(ids):
        ins += ['-ss', str(ss), '-i', arq_anim(tid)]
        fl.append(f'[{k}:v]setpts=PTS/0.85,scale={cw}:{ch}:force_original_aspect_ratio=increase,crop={cw}:{ch},fps={FPS},tpad=stop_mode=clone:stop_duration=10[v{k}]')
    fl.append(f'color=c=#FAF6EF:s=1080x1920:r={FPS}[bg]')
    fl.append('[bg][v0]overlay=0:0[a];[a][v1]overlay=548:0[b];[b][v2]overlay=0:974[c];[c][v3]overlay=548:974[o]')
    run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-an', '-frames:v', str(n),
                                                   '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', out])


PHONE = dict(x=210, y=360, w=660, h=1428)  # tela do celular na composição 9:16


def seg_celular(dur, out, ss=0.0):
    n = round(dur * FPS); q = f'{R}/q1/q1.mp4'
    disp = dur_video(q) - ss
    k = min(1.0, disp / dur) if dur > disp else 1.0
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'color=c=#F1EFF9:s=1080x1920:r={FPS}', '-ss', str(ss), '-i', q, '-filter_complex',
         f"[1:v]setpts=PTS/{max(k, 0.75):.3f},scale={PHONE['w']}:{PHONE['h']},fps={FPS},tpad=stop_mode=clone:stop_duration=20[q];[0:v][q]overlay={PHONE['x']}:{PHONE['y']}[o]",
         '-map', '[o]', '-frames:v', str(n), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', out])


def moldura_celular():
    """Aro do celular + cantos arredondados da tela (fica por cima da gravação)."""
    p = PHONE; m = 22; r = 70
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    # máscara: tudo fora da tela arredondada na cor do fundo
    mask = Image.new('L', (W, H), 255); ImageDraw.Draw(mask).rounded_rectangle((p['x'], p['y'], p['x'] + p['w'], p['y'] + p['h']), r, fill=0)
    fundo = Image.new('RGBA', (W, H), (241, 239, 249, 255)); im.paste(fundo, (0, 0), mask)
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((p['x'] - m, p['y'] - m + 18, p['x'] + p['w'] + m, p['y'] + p['h'] + m + 18), r + m, fill=(40, 40, 70, 90))
    out = Image.new('RGBA', (W, H), (0, 0, 0, 0)); out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(26)))
    out.alpha_composite(im)
    d = ImageDraw.Draw(out)
    d.rounded_rectangle((p['x'] - m, p['y'] - m, p['x'] + p['w'] + m, p['y'] + p['h'] + m), r + m, outline=(34, 36, 48, 255), width=m)
    d.rounded_rectangle((p['x'] + p['w'] // 2 - 80, p['y'] + 14, p['x'] + p['w'] // 2 + 80, p['y'] + 50), 18, fill=(20, 20, 28, 255))
    return out


# ------------------------------------------------------------------ peças gráficas

def titulo(txt, estilo='branco', tam=78, largura=920):
    f = fonte('ExtraBold', tam)
    if estilo == 'cartao':
        t = desenha_texto(txt, f, C['azul'], C['lavf'], largura=largura - 80, esp=1.1)
        return cartao(t, C['creme'], raio=34, padx=40, pady=22, alpha=244)
    return desenha_texto(txt, f, C['branco'], C['lav'], largura=largura, esp=1.1, sombra=(14, 0.75, 4))


def destaque(txt, tam=46):
    t = desenha_texto(txt, fonte('ExtraBold', tam), C['azul'], C['lavf'], largura=820, esp=1.12)
    return cartao(t, C['creme'], raio=30, padx=36, pady=18, alpha=240)


def legenda_img(blocos_txt, estilo, hlset):
    f = fonte('SemiBold', 58)
    toks = blocos_txt.split()
    marc = ' '.join((f'**{t}**' if norm(t) in hlset else t) for t in toks)
    marc = re.sub(r'\*\* \*\*', ' ', marc)
    if estilo == 'cartao':
        t = desenha_texto(marc, f, C['branco'], C['lav'], largura=860, esp=1.12)
        return cartao(t, C['azul'], raio=24, padx=30, pady=14, alpha=int(255 * 0.85), sombra=False)
    if estilo == 'stories':
        t = desenha_texto(marc, fonte('SemiBold', 54), C['branco'], C['lav'], largura=860, esp=1.12)
        return cartao(t, (0, 0, 0), raio=18, padx=26, pady=12, alpha=int(255 * 0.6), sombra=False)
    return desenha_texto(marc, f, C['branco'], C['lav'], largura=880, esp=1.1, sombra=(8, 0.85, 2), contorno=2, cor_contorno=(40, 40, 60))


FRACAS = set('a o as os de do da dos das e em no na nos nas um uma que para com se ao aos à por pelo pela ou mas é'.split())


def blocos_legenda(ws, max_chars=40, fim_global=None):
    """Agrupa as palavras em blocos de até 2 linhas curtas, quebrando na pontuação."""
    bl = []; atual = []
    for i, w in enumerate(ws):
        atual.append(w)
        txt = ' '.join(x[0] for x in atual)
        pont = w[0][-1] in '.?!:;,'
        prox_len = len(txt) + (len(ws[i + 1][0]) + 1 if i + 1 < len(ws) else 0)
        if (w[0][-1] in '.?!' and len(txt) >= 4) or (pont and len(txt) >= 22) or prox_len > max_chars:
            # não termina o bloco em palavra solta (artigo, preposição): ela passa para o próximo
            sobra = []
            while len(atual) > 2 and norm(atual[-1][0]) in FRACAS and atual[-1][0][-1] not in '.?!,:;':
                sobra.insert(0, atual.pop())
            bl.append(atual); atual = sobra
    if atual: bl.append(atual)
    out = []
    for k, b in enumerate(bl):
        t0 = b[0][1] - 0.06
        t1 = bl[k + 1][0][1] - 0.04 if k + 1 < len(bl) else b[-1][2] + 0.5
        if t1 - b[-1][2] > 0.6: t1 = b[-1][2] + 0.6
        out.append((' '.join(x[0] for x in b), t0, t1))
    return out


def relogio(txt):
    f = fonte('Black', 210)
    im = desenha_texto(txt, f, (255, 255, 255), (255, 255, 255))
    glow = Image.new('RGBA', (im.width + 120, im.height + 120), (0, 0, 0, 0)); glow.alpha_composite(im, (60, 60))
    g = glow.filter(ImageFilter.GaussianBlur(22)); arr = np.array(g); arr[..., :3] = (210, 205, 255); g = Image.fromarray(arr)
    out = Image.new('RGBA', glow.size, (0, 0, 0, 0)); out.alpha_composite(g); out.alpha_composite(glow)
    return out


def logo_img(largura):
    im = Image.open(f'{SITE}/logo.png').convert('RGBA'); k = largura / im.width
    return im.resize((largura, int(im.height * k)), Image.LANCZOS)


def simbolo(lado, alpha=0.6):
    im = Image.open(f'{SITE}/logo-simbolo.png').convert('RGBA').resize((lado, lado), Image.LANCZOS)
    a = np.array(im); a[..., 3] = (a[..., 3] * alpha).astype(np.uint8); return Image.fromarray(a)


def ondas(h_total):
    im = Image.new('RGBA', (W, h_total), C['creme'] + (255,)); d = ImageDraw.Draw(im)
    def onda(y, amp, cor, fase, freq=1.2):
        pts = [(x, y + amp * math.sin(x / W * math.pi * 2 * freq + fase)) for x in range(0, W + 10, 10)]
        d.polygon(pts + [(W, h_total), (0, h_total)], fill=cor)
    onda(h_total - 300, 36, C['lavc'] + (255,), 0.4)
    onda(h_total - 210, 30, (220, 232, 225, 255), 2.2, 0.9)
    onda(h_total - 120, 22, C['lav'] + (255,), 4.0, 1.4)
    # topo
    d.ellipse((-260, -380, 520, 260), fill=(241, 239, 249, 255))
    d.ellipse((W - 330, -260, W + 260, 200), fill=(237, 244, 240, 255))
    return im


def botao(txt, largura=820, alt=128, cor=C['ser']):
    im = Image.new('RGBA', (largura + 60, alt + 60), (0, 0, 0, 0))
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((30, 40, 30 + largura, 40 + alt), alt // 2, fill=(40, 70, 60, 110))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(12)))
    d = ImageDraw.Draw(im); d.rounded_rectangle((30, 30, 30 + largura, 30 + alt), alt // 2, fill=cor + (255,))
    seta = txt.endswith('→'); txt = txt.replace('→', '').strip()
    f = fonte('ExtraBold', 52); tw = f.getlength(txt) + (60 if seta else 0)
    x0 = 30 + (largura - tw) / 2; y0 = 30 + (alt - 62) / 2
    d.text((x0, y0), txt, font=f, fill=(255, 255, 255))
    if seta:
        ax = x0 + f.getlength(txt) + 26; ay = 30 + alt / 2 + 2
        d.line((ax, ay, ax + 30, ay), fill=(255, 255, 255), width=7)
        d.line((ax + 16, ay - 15, ax + 31, ay), fill=(255, 255, 255), width=7); d.line((ax + 16, ay + 15, ax + 31, ay), fill=(255, 255, 255), width=7)
    return im


def selo(txt):
    t = desenha_texto(txt, fonte('ExtraBold', 38), C['azul'], C['lavf'])
    return cartao(t, C['lavc'], raio=40, padx=30, pady=6, sombra=False)


def capa(nome, largura):
    im = Image.open(f'{SITE}/capas/{nome}.webp').convert('RGBA'); k = largura / im.width
    im = im.resize((largura, int(im.height * k)), Image.LANCZOS)
    m = 40; out = Image.new('RGBA', (im.width + 2 * m, im.height + 2 * m), (0, 0, 0, 0))
    sh = Image.new('RGBA', out.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((m, m + 14, m + im.width, m + im.height + 14), 14, fill=(30, 30, 60, 110))
    out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(18)))
    mk = Image.new('L', im.size, 0); ImageDraw.Draw(mk).rounded_rectangle((0, 0, im.width, im.height), 12, fill=255)
    im.putalpha(mk); out.alpha_composite(im, (m, m)); return out


def pagina(n, largura):
    im = Image.open(f'{SITE}/telas/{n:02d}.webp').convert('RGBA'); k = largura / im.width
    im = im.resize((largura, int(im.height * k)), Image.LANCZOS)
    m = 30; out = Image.new('RGBA', (im.width + 2 * m, im.height + 2 * m), (0, 0, 0, 0))
    sh = Image.new('RGBA', out.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle((m, m + 10, m + im.width, m + im.height + 10), fill=(30, 30, 60, 90))
    out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14))); out.alpha_composite(im, (m, m)); return out


def thumb_circ(tid, lado, anel=None):
    im = Image.open(arq_still(tid)).convert('RGBA')
    w, h = im.size; s = min(w, h); im = im.crop(((w - s) // 2, int(h * 0.22), (w - s) // 2 + s, int(h * 0.22) + s)).resize((lado, lado), Image.LANCZOS)
    mk = Image.new('L', (lado, lado), 0); ImageDraw.Draw(mk).ellipse((0, 0, lado - 1, lado - 1), fill=255); im.putalpha(mk)
    m = 16; out = Image.new('RGBA', (lado + 2 * m, lado + 2 * m), (0, 0, 0, 0)); d = ImageDraw.Draw(out)
    if anel: d.ellipse((0, 0, lado + 2 * m - 1, lado + 2 * m - 1), fill=anel + (255,))
    else: d.ellipse((m - 6, m - 6, lado + m + 5, lado + m + 5), fill=(255, 255, 255, 255))
    out.alpha_composite(im, (m, m)); return out


CICLO_TXT = ['Adormece\nno **colo**', 'Vai para\no **berço**', '**Desperta**', 'Procura o\n**colo** de novo']
CICLO_IDS = ['L01', 'L02', 'L03', 'L04']


def ciclo_img(ativo=None, escala=1.0, centro=True, giro=0.0):
    """Ciclo de Dependência do Sono: 4 etapas em círculo, setas em Lavanda, centro 'O ciclo se repete'."""
    S = int(1000 * escala); im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    cx = cy = S / 2; Rr = 330 * escala; lado = int(170 * escala)
    # arco
    for k in range(4):
        a0 = -90 + k * 90 + 24 + giro; a1 = a0 + 42
        d.arc((cx - Rr, cy - Rr, cx + Rr, cy + Rr), a0, a1, fill=C['lavf'] + (255,), width=max(4, int(10 * escala)))
        ang = math.radians(a1); px, py = cx + Rr * math.cos(ang), cy + Rr * math.sin(ang)
        tang = ang + math.pi / 2; L = 26 * escala
        p1 = (px + L * math.cos(tang - 2.6), py + L * math.sin(tang - 2.6)); p2 = (px + L * math.cos(tang + 2.6), py + L * math.sin(tang + 2.6))
        d.polygon([(px + 8 * escala * math.cos(tang), py + 8 * escala * math.sin(tang)), p1, p2], fill=C['lavf'] + (255,))
    if centro:
        t = desenha_texto('O ciclo\nse **repete**', fonte('ExtraBold', int(64 * escala)), C['azul'], C['lavf'])
        im.alpha_composite(t, (int(cx - t.width / 2), int(cy - t.height / 2)))
    for k in range(4):
        ang = math.radians(-90 + k * 90); px, py = cx + Rr * math.cos(ang), cy + Rr * math.sin(ang)
        th = thumb_circ(CICLO_IDS[k], lado, anel=C['lavf'] if ativo == k else None)
        im.alpha_composite(th, (int(px - th.width / 2), int(py - th.height / 2)))
    return im


def tela_final(txt, h=H, comercial=False, botao_txt='Fazer o teste gratuito →'):
    """Lista de (imagem, x, y, atraso) da tela final (fundo creme com ondas)."""
    k = h / H
    pec = [(ondas(h), 0, 0, 0.0)]
    lg = logo_img(520 if h == H else 440); pec.append((lg, (W - lg.width) // 2, int(250 * k) if h == H else 90, 0.05))
    if comercial:
        prot = capa('protocolo', 380 if h == H else 300)
        bon = [capa(n, 210 if h == H else 165) for n in ('diario', 'checklist', 'mapa')]
        yb = int(560 * k) if h == H else 300
        xs = [70, (W - bon[1].width) // 2, W - 70 - bon[2].width]
        for i, b in enumerate(bon):
            pec.append((b, xs[i] + (-30 if i == 0 else 30 if i == 2 else 0), yb + 170 + (20 if i != 1 else 60), 0.2 + 0.08 * i))
        pec.append((prot, (W - prot.width) // 2, yb, 0.15))
        t = desenha_texto('Protocolo completo **+ 3 bônus**', fonte('ExtraBold', 50 if h == H else 44), C['azul'], C['lavf'])
        yt = yb + prot.height - 10
        pec.append((t, (W - t.width) // 2, yt, 0.35))
        p = desenha_texto('R$ 19,90', fonte('Black', 150 if h == H else 120), C['azul'], C['azul'])
        pec.append((p, (W - p.width) // 2, yt + t.height + (-10 if h == H else 6), 0.45))
        bt = botao(botao_txt); yb2 = yt + t.height + p.height + (-20 if h == H else 0)
        pec.append((bt, (W - bt.width) // 2, yb2, 0.55))
        s = desenha_texto('Faça o teste gratuito para começar', fonte('SemiBold', 38), C['azul'], C['azul'])
        pec.append((s, (W - s.width) // 2, yb2 + bt.height - 10, 0.62))
        return pec
    t = desenha_texto(txt, fonte('ExtraBold', 72 if h == H else 64), C['azul'], C['lavf'], largura=880, esp=1.12)
    yt = int(700 * k) if h == H else 330
    pec.append((t, (W - t.width) // 2, yt, 0.15))
    bt = botao(botao_txt); yb = yt + t.height + (60 if h == H else 30)
    pec.append((bt, (W - bt.width) // 2, yb, 0.3))
    s = selo('2 minutos · gratuito'); pec.append((s, (W - s.width) // 2, yb + bt.height + 10, 0.42))
    return pec
