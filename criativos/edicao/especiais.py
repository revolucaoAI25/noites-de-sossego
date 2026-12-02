"""Peças específicas de cada criativo (desenhadas por trás do texto, acima da base)."""
import math
from PIL import Image, ImageDraw
from nds import *


def numero_celula(n):
    f = fonte('Black', 84)
    t = desenha_texto(str(n), f, C['branco'], C['branco'])
    b = Image.new('RGBA', (t.width + 48, t.height + 28), (0, 0, 0, 0)); d = ImageDraw.Draw(b)
    d.rounded_rectangle((0, 0, b.width - 1, b.height - 1), 30, fill=C['lavf'] + (235,))
    b.alpha_composite(t, (24, 14)); return b


def caixinha(txt):
    """Figurinha de pergunta (estilo Stories, sem marca do Instagram)."""
    f1 = fonte(INTER, 34); f2 = ImageFont.truetype(INTER, 46)
    w = 900; corpo = quebra(txt, f2, w - 100)
    linhas = corpo.split('\n'); lh = 60
    h = 110 + lh * len(linhas) + 40
    im = Image.new('RGBA', (w + 40, h + 40), (0, 0, 0, 0))
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((20, 28, 20 + w, 28 + h), 30, fill=(0, 0, 0, 80))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(12)))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((20, 20, 20 + w, 20 + h), 30, fill=(255, 255, 255, 255))
    d.rounded_rectangle((20, 20, 20 + w, 20 + 92), 30, fill=(142, 134, 200, 255)); d.rectangle((20, 80, 20 + w, 112), fill=(142, 134, 200, 255))
    tw = f1.getlength('Pergunta frequente'); d.text((20 + (w - tw) / 2, 44), 'Pergunta frequente', font=f1, fill=(255, 255, 255))
    for k, ln in enumerate(linhas):
        lw = f2.getlength(ln); d.text((20 + (w - lw) / 2, 20 + 92 + 26 + k * lh), ln, font=f2, fill=(20, 20, 24))
    return im


def seta(txt):
    f = fonte('ExtraBold', 56)
    t = desenha_texto(txt, f, C['branco'], C['branco'])
    im = Image.new('RGBA', (max(t.width, 160) + 40, t.height + 200), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    im.alpha_composite(t, ((im.width - t.width) // 2, 0))
    cx = im.width // 2; y0 = t.height + 20
    d.line((cx, y0, cx, y0 + 120), fill=(255, 255, 255, 255), width=14)
    d.polygon([(cx - 50, y0 + 90), (cx + 50, y0 + 90), (cx, y0 + 160)], fill=(255, 255, 255, 255))
    out = Image.new('RGBA', im.size, (0, 0, 0, 0))
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); a = im.split()[3]; sh.putalpha(a.point(lambda v: int(v * .6)))
    out.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8))); out.alpha_composite(im); return out


def transicoes(fmt):
    """7 cartões numerados: 1–3 Preparar (Lavanda), 4–5 Transferir (Sálvia), 6–7 Consolidar (Areia)."""
    cores = [C['lav']] * 3 + [C['salv']] * 2 + [C['areia']] * 3
    lado = 124; gap = 14
    ims = []
    for i in range(7):
        im = Image.new('RGBA', (lado + 20, lado + 30), (0, 0, 0, 0))
        sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((10, 16, 10 + lado, 16 + lado), 26, fill=(30, 30, 60, 70))
        im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)))
        d = ImageDraw.Draw(im); d.rounded_rectangle((10, 10, 10 + lado, 10 + lado), 26, fill=cores[i] + (255,))
        t = desenha_texto(str(i + 1), fonte('Black', 72), C['azul'], C['azul']); im.alpha_composite(t, (10 + (lado - t.width) // 2, 10 + (lado - t.height) // 2))
        ims.append(im)
    return ims, lado, gap


def gerar(cid, spec, fmt, Lg, q, T, ini_final):
    cam = []; sfx = []
    hh = Lg['h']; off = Lg['off']

    # celular com o quiz
    if spec.get('phone'):
        a, b = spec['phone']; t0, t1 = q(a) - 0.04, q(b) - 0.04
        mold = moldura_celular().crop((0, off, W, off + hh))
        cam.append(Camada(mold, 0, 0, t0, t1, fin=0, fout=0, dy=0))
        if spec.get('phone_card'):
            im = destaque(spec['phone_card'])
            cam.append(Camada(im, 0, (PHONE['y'] - off) - im.height - 6 if fmt == '916' else 8, t0 + 0.15, t1, cx=True, escala0=0.9))
            sfx.append((t0 + 0.15, 'pop'))
        for k in range(4): sfx.append((t0 + 1.05 + k * 2.25, 'tap'))

    # números sobre a grade 2×2
    for a, b in spec.get('grades', []):
        t0, t1 = q(a) - 0.04, q(b) - 0.04
        pos = [(36, 520), (584, 520), (36, 992), (584, 992)]
        for k, (x, y) in enumerate(pos):
            im = numero_celula(k + 1)
            yy = y - off if fmt == '916' else max(10, y - off) if y - off > 0 else y - off
            if fmt != '916' and y - off < 0: yy = 20 + (0 if k < 2 else 0)
            cam.append(Camada(im, x, yy if fmt == '916' else (y - off if y - off >= 10 else 10), t0 + 0.25 * k + 0.1, t1, fin=0.2, dy=0, escala0=0.6))
            sfx.append((t0 + 0.25 * k + 0.1, 'tap'))

    # cartões dos 4 perfis (G01)
    for k, (a, txt) in enumerate(spec.get('perfis', [])):
        t0 = q(a); t1 = q(spec['perfis'][k + 1][0]) - 0.06 if k + 1 < len(spec['perfis']) else q('Cada um') - 0.06
        im = destaque(txt, tam=54)
        cam.append(Camada(im, 0, Lg['card_base'] - im.height - 40, t0, t1, cx=True, escala0=0.9)); sfx.append((t0, 'pop'))

    # ciclo (A01: tela cheia no creme)
    if spec.get('ciclo'):
        a, b = spec['ciclo']; t0, t1 = q(a) - 0.04, q(b) - 0.04
        im = ciclo_img(escala=0.95 if fmt == '916' else 0.68)
        cy = Lg['centro'] - 190 if fmt == '916' else 515
        cam.append(Camada(im, 0, cy - im.height // 2, t0, t1, fin=0.4, dy=0, cx=True, escala0=0.85))
        t = desenha_texto('**Ciclo de Dependência** do Sono', fonte('ExtraBold', 60), C['azul'], C['lavf'], largura=900)
        cam.append(Camada(t, 0, cy - im.height // 2 - t.height + 20, t0 + 0.3, t1, cx=True))

    # E01: ciclo que se desenha, etapas, giro e perfis
    if spec.get('etapas'):
        et = spec['etapas']; tt = [q(x) - 0.04 for x in et]
        esc = 0.86 if fmt == '916' else 0.66
        grande = ciclo_img(escala=esc)
        cy = Lg['centro'] - 150 if fmt == '916' else 515
        cam.append(Camada(grande, 0, cy - grande.height // 2, 0.0, tt[0], fin=0.6, dy=0, cx=True, escala0=0.8))
        for k in range(4):
            mini = ciclo_img(ativo=k, escala=0.42 if fmt == '916' else 0.34, centro=False)
            cam.append(Camada(mini, 0, Lg['ciclo_y'], tt[k], tt[k + 1], fin=0.15 if k else 0.3, fout=0.05, dy=0, cx=True))
            lab = destaque(f'**{k + 1}** · ' + CICLO_TXT[k].replace('\n', ' '), tam=50)
            cam.append(Camada(lab, 0, Lg['card_base'] - lab.height, tt[k], tt[k + 1] - 0.05, cx=True, escala0=0.9)); sfx.append((tt[k], 'tap'))
        # giro: destaque passeando pelas 4 etapas
        t0, t1 = tt[4], q('Uma maneira') - 0.04
        ims = [ciclo_img(ativo=k, escala=esc) for k in range(4)]
        passo = 0.34; t = t0; k = 0
        while t < t1:
            cam.append(Camada(ims[k % 4], 0, cy - ims[0].height // 2, t, min(t + passo + 0.02, t1), fin=0.0 if k else 0.25, fout=0.0, dy=0, cx=True))
            if k < 8: sfx.append((t, 'tap'))
            t += passo; k += 1
        nm = desenha_texto('**Ciclo de Dependência** do Sono', fonte('ExtraBold', 58), C['azul'], C['lavf'], largura=900)
        cam.append(Camada(nm, 0, cy - ims[0].height // 2 - nm.height + 30, q('É o chamado') - 0.05, t1, cx=True))
        for a, b in [('Mas essa adaptação', 'Clique em Saiba Mais')]:
            g0, g1 = q(a) - 0.04, q(b) - 0.1
            pos = [(36, 520), (584, 520), (36, 992), (584, 992)]
            for k, (x, y) in enumerate(pos):
                im = numero_celula(k + 1); yy = y - off
                cam.append(Camada(im, x, yy if yy >= 10 else 10, g0 + 0.2 * k, g1, fin=0.2, dy=0, escala0=0.6)); sfx.append((g0 + 0.2 * k, 'tap'))

    # F01: caixinha fixa, janela de vídeo e seta
    if spec.get('caixinha'):
        im = caixinha(spec['caixinha'])
        cam.append(Camada(im, 0, Lg['caixa_y'], 0.0, T + 1, fin=0.25, fout=0, dy=0, cx=True, escala0=0.85)); sfx.append((0.02, 'pop'))
    if spec.get('pip'):
        a, id1, id2 = spec['pip']; t0 = q(a) - 0.04; t1 = q('Mas isso não') - 0.1
        meio = (t0 + t1) / 2
        from montar import CamadaVideo
        w, h = (340, 604) if fmt == '916' else (250, 444); x = W - w - 70; y = 660 if fmt == '916' else 455
        cam.append(CamadaVideo(id1, 2.4, x, y, w, h, t0 + 0.2, meio))
        cam.append(CamadaVideo(id2, 1.2, x, y, w, h, meio, t1))
    if spec.get('seta'):
        a, txt = spec['seta']; t0 = q(a) - 0.05
        im = seta(txt)
        cam.append(Camada(im, 0, 1250 if fmt == '916' else Lg['h'] - im.height - 30, t0, T + 1, fin=0.3, dy=40, cx=True)); sfx.append((t0, 'pop'))

    # H01: produto, páginas, 3 transições, bônus e preço
    if cid == 'H01':
        cyc = 760 if fmt == '916' else 480
        sc = 1.0 if fmt == '916' else 0.68
        t_pag, t_tr, t_bon, t_dig, t_preco = q('São 55'), q('Tudo através'), q('Você ainda recebe'), q('Um material digital'), q('Tudo isso por')
        # capa
        pc = capa('protocolo', int(500 * sc))
        cam.append(Camada(pc, 0, cyc + int((70 if fmt == '916' else 190) * sc) - pc.height // 2, 0.15, t_pag - 0.05, fin=0.45, dy=40, cx=True, escala0=0.9))
        # páginas em leque
        pags = [5, 8, 10, 3]
        for k, n in enumerate(pags):
            p = pagina(n, int(430 * sc)).rotate([-9, -3, 3, 9][k], resample=Image.BICUBIC, expand=True)
            x = int(W / 2 - p.width / 2 + [-170, -60, 60, 170][k] * sc)
            cam.append(Camada(p, x, cyc - p.height // 2 + [30, 6, 6, 30][k], t_pag + 0.18 * k, t_tr - 0.05, fin=0.3, dy=50))
            sfx.append((t_pag + 0.18 * k, 'tap'))
        lab = destaque('**55 páginas** · 4 perfis · por idade', tam=48)
        cam.append(Camada(lab, 0, int(cyc - 470 * sc) if fmt == '916' else 20, t_pag + 0.5, t_tr - 0.05, cx=True))
        # 7 cartões
        ims, lado, gap = transicoes(fmt)
        tot = 7 * (lado + 20) - 20 + 6 * (gap - 20)
        x0 = (W - (7 * lado + 6 * gap)) // 2 - 10
        yc = cyc - 120
        for i, im in enumerate(ims):
            cam.append(Camada(im, x0 + i * (lado + gap), yc, t_tr + 0.12 * i, t_bon - 0.05, fin=0.25, dy=30, escala0=0.7)); sfx.append((t_tr + 0.12 * i, 'tap'))
        grupos = [('Preparar', 0, 3, C['lavf']), ('Transferir', 3, 5, C['ser']), ('Consolidar', 5, 7, (176, 146, 90))]
        for nome, i0, i1, cor in grupos:
            t0 = q(nome.lower()) - 0.05
            t = desenha_texto(nome, fonte('ExtraBold', 40 if (i1 - i0) > 2 else 34), cor, cor)
            xc = x0 + i0 * (lado + gap) + ((i1 - i0) * (lado + gap) - gap) // 2 + 10
            cam.append(Camada(t, xc - t.width // 2, yc + lado + 40, t0, t_bon - 0.05, fin=0.25))
        tt = desenha_texto('**Método das 3 Transições**', fonte('ExtraBold', 60), C['azul'], C['lavf'], largura=900)
        cam.append(Camada(tt, 0, yc - tt.height - 40, t_tr, t_bon - 0.05, cx=True))
        # bônus
        nomes = [('o Diário', 'diario', 'Diário das\n7 Noites'), ('o Checklist', 'checklist', 'Checklist do\nQuarto Perfeito'), ('o Mapa', 'mapa', 'Mapa do Sono\npor Idade')]
        bw = int(290 * sc); xs = [W // 2 - bw - 60 - bw // 2 - 20, W // 2 - bw // 2 - 20, W // 2 + bw // 2 + 40]
        bt = desenha_texto('Você ainda recebe **3 bônus**', fonte('ExtraBold', 60), C['azul'], C['lavf'], largura=900)
        cam.append(Camada(bt, 0, cyc - int(420 * sc), t_bon, t_dig - 0.05, cx=True))
        for k, (a, nm, lab) in enumerate(nomes):
            t0 = q(a) - 0.05; im = capa(nm, bw)
            cam.append(Camada(im, xs[k], cyc - im.height // 2 + (40 if k == 1 else 0), t0, t_dig - 0.05, fin=0.3, dy=40, escala0=0.85)); sfx.append((t0, 'pop'))
            l = desenha_texto(lab, fonte('ExtraBold', 34), C['azul'], C['azul'])
            cam.append(Camada(l, xs[k] + (im.width - l.width) // 2, cyc + im.height // 2 + (40 if k == 1 else 0) - 10, t0 + 0.1, t_dig - 0.05))
        # celular com página
        p = pagina(3, int(520 * sc)); ph = Image.new('RGBA', (p.width + 20, p.height + 20), (0, 0, 0, 0)); d = ImageDraw.Draw(ph)
        d.rounded_rectangle((0, 0, ph.width - 1, ph.height - 1), 56, fill=(34, 36, 48, 255)); ph.alpha_composite(p, (10, 10))
        mk = Image.new('L', ph.size, 0); ImageDraw.Draw(mk).rounded_rectangle((0, 0, ph.width - 1, ph.height - 1), 56, fill=255)
        ph.putalpha(Image.fromarray(np.minimum(np.asarray(ph.split()[3]), np.asarray(mk))))
        cam.append(Camada(ph, 0, cyc - ph.height // 2, t_dig, t_preco - 0.05, fin=0.4, dy=60, cx=True))
        lab = destaque('consulte pelo **celular**', tam=48)
        cam.append(Camada(lab, 0, cyc + ph.height // 2 - 40, t_dig + 0.3, t_preco - 0.05, cx=True))
        # preço
        comp = []
        pc2 = capa('protocolo', int(420 * sc)); bs = [capa(n, int(220 * sc)) for n in ('diario', 'checklist', 'mapa')]
        ytop = cyc - int(420 * sc)
        cam.append(Camada(bs[0], W // 2 - int(380 * sc), ytop + int(170 * sc), t_preco + 0.1, ini_final, fin=0.3))
        cam.append(Camada(bs[2], W // 2 + int(160 * sc), ytop + int(170 * sc), t_preco + 0.18, ini_final, fin=0.3))
        cam.append(Camada(pc2, 0, ytop, t_preco, ini_final, fin=0.35, cx=True, escala0=0.9))
        pr = desenha_texto('R$ 19,90', fonte('Black', int(190 * sc)), C['azul'], C['azul'])
        cam.append(Camada(pr, 0, ytop + pc2.height - 20, q('19,90') - 0.15, ini_final, fin=0.3, dy=0, cx=True, escala0=0.6)); sfx.append((q('19,90') - 0.15, 'pop'))
        tx = desenha_texto('Protocolo **+ 3 bônus**', fonte('ExtraBold', 52), C['azul'], C['lavf'])
        cam.append(Camada(tx, 0, ytop + pc2.height - 20 + pr.height + 14, t_preco + 0.3, ini_final, cx=True))
    return cam, sfx
