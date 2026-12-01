"""Gera os 8 áudios do Kit Dorme Mais Rápido (sintetizados, sem direitos de terceiros) e o .zip de entrega.

Ruídos: 10 min cada, emendados para tocar em repetição sem corte.
Melodias (domínio público: Brahms e "Brilha, brilha"): ~8 min cada.
Uso: python3 audio.py
"""
import os, subprocess, tempfile, zipfile
import numpy as np
from scipy import signal

SR = 22050
RAIZ = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(RAIZ, '.build', 'audios')
# Entrega: pasta compartilhada no Google Drive (link em src/config/entrega.ts). O .zip fica só em .build.
SAIDA = os.path.join(OUT, 'Extra - Kit Dorme Mais Rapido - Audios.zip')
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)


def normaliza(x, rms_db=-21.0, pico=0.89):
    x = x - np.mean(x)
    alvo = 10 ** (rms_db / 20)
    x = x * (alvo / (np.sqrt(np.mean(x ** 2)) + 1e-12))
    m = np.max(np.abs(x))
    return x * (pico / m) if m > pico else x


def emenda(x, seg=4.0):
    """Faz o fim casar com o começo (crossfade), para tocar em repetição sem clique."""
    n = int(seg * SR)
    a, b = x[:n], x[-n:]
    t = np.linspace(0, np.pi / 2, n)
    meio = x[n:-n]
    junta = b * np.cos(t) + a * np.sin(t)
    return np.concatenate([junta, meio])


def ruido(cor, seg):
    n = int(seg * SR)
    w = rng.standard_normal(n)
    if cor == 'branco':
        y = signal.lfilter(*signal.butter(4, 9000 / (SR / 2)), w)  # tira o chiado mais agudo
    elif cor == 'rosa':  # filtro de Voss/Kellet (1/f)
        b = [0.049922035, -0.095993537, 0.050612699, -0.004408786]
        a = [1, -2.494956002, 2.017265875, -0.522189400]
        y = signal.lfilter(b, a, w)
    else:  # marrom (1/f²), integrado com vazamento
        y = signal.lfilter([1], [1, -0.995], w)
        y = signal.lfilter(*signal.butter(2, 25 / (SR / 2), 'high'), y)
    return y


def shhh(seg):
    n = int(seg * SR)
    y = ruido('rosa', seg)
    y = signal.lfilter(*signal.butter(4, [1800 / (SR / 2), 7000 / (SR / 2)], 'band'), y)
    t = np.arange(n) / SR
    # "shhh" no ritmo de uma respiração lenta (~16 por minuto), nunca chegando ao silêncio
    env = 0.55 + 0.45 * np.clip(np.sin(2 * np.pi * (16 / 60) * t), 0, 1) ** 0.6
    env = signal.lfilter(*signal.butter(1, 6 / (SR / 2)), env)
    return y * env


def utero(seg):
    n = int(seg * SR)
    fundo = ruido('marrom', seg)
    fundo = signal.lfilter(*signal.butter(4, 420 / (SR / 2)), fundo)
    bpm = 72
    batida = np.zeros(n)
    passo = int(60 / bpm * SR)
    tb = np.arange(int(0.16 * SR)) / SR

    def golpe(f, amp, dur):
        return amp * np.sin(2 * np.pi * f * tb) * np.exp(-tb / dur)

    lub, dub = golpe(48, 1.0, 0.035), golpe(62, 0.7, 0.03)
    for i in range(0, n - passo, passo):
        j = i + int(rng.normal(0, 0.006) * SR)
        if j < 0:
            continue
        batida[j:j + len(lub)] += lub[: max(0, min(len(lub), n - j))]
        k = j + int(0.28 * SR)
        batida[k:k + len(dub)] += dub[: max(0, min(len(dub), n - k))]
    fundo = fundo / np.sqrt(np.mean(fundo ** 2))
    batida = batida / (np.sqrt(np.mean(batida ** 2)) + 1e-9)
    return 0.8 * fundo + 0.55 * batida


NOTAS = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def freq(nota):
    nome, oit = nota[:-1], int(nota[-1])
    semi = NOTAS[nome[0]] + (1 if '#' in nome else 0) + 12 * (oit - 4) - 9
    return 440 * 2 ** (semi / 12)


BRAHMS = [
    ('E4', .5), ('E4', .5), ('G4', 2), ('E4', .5), ('E4', .5), ('G4', 2), ('E4', .5), ('G4', .5), ('C5', 1), ('B4', 1.5), ('A4', .5), ('A4', 1), ('G4', 2),
    ('D4', .5), ('E4', .5), ('F4', 1), ('D4', 1), ('D4', .5), ('E4', .5), ('F4', 2), ('D4', .5), ('F4', .5), ('B4', .5), ('A4', .5), ('G4', 1), ('B4', 1), ('C5', 2),
    ('C4', .5), ('C4', .5), ('C5', 2), ('A4', .5), ('F4', .5), ('G4', 2), ('E4', .5), ('C4', .5), ('F4', 1), ('G4', 1), ('A4', 1), ('G4', 2),
    ('C4', .5), ('C4', .5), ('C5', 2), ('A4', .5), ('F4', .5), ('G4', 2), ('E4', .5), ('C4', .5), ('F4', 1), ('E4', 1), ('D4', 1), ('C4', 3),
]
BRILHA = [(n, d) for linha in [
    'C4 C4 G4 G4 A4 A4 G4:2', 'F4 F4 E4 E4 D4 D4 C4:2', 'G4 G4 F4 F4 E4 E4 D4:2',
    'G4 G4 F4 F4 E4 E4 D4:2', 'C4 C4 G4 G4 A4 A4 G4:2', 'F4 F4 E4 E4 D4 D4 C4:3',
] for tok in linha.split() for n, d in [(tok.split(':')[0], float(tok.split(':')[1]) if ':' in tok else 1.0)]]
# acordes de apoio para "Brilha, brilha" (um por compasso de 4 tempos, em meias)
ACORDES_BRILHA = ['C', 'F', 'C', 'G', 'C', 'G', 'C', 'G'] * 1


def caixinha(f, dur):
    t = np.arange(int((dur + 1.6) * SR)) / SR
    parc = [(1, 1.0, 1.3), (2.0, .32, .7), (3.01, .14, .45), (4.17, .09, .3), (5.43, .05, .2)]
    y = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t / d) for m, a, d in parc)
    att = np.minimum(1, t / 0.009)
    return y * att


def piano(f, dur):
    t = np.arange(int((dur + 2.2) * SR)) / SR
    y = sum((0.75 ** (k - 1)) * np.sin(2 * np.pi * f * k * t * (1 + 0.0004 * k * k)) * np.exp(-t / (2.6 / k ** 0.7)) for k in range(1, 7))
    att = np.minimum(1, t / 0.012)
    return y * att


def reverb(x, seg=2.2, mix=0.28):
    n = int(seg * SR)
    ir = rng.standard_normal(n) * np.exp(-np.arange(n) / (SR * seg / 5))
    ir = signal.lfilter(*signal.butter(2, 3500 / (SR / 2)), ir)
    ir /= np.sqrt(np.sum(ir ** 2))
    molhado = signal.fftconvolve(x, ir)[: len(x)]
    return (1 - mix) * x + mix * molhado


def melodia(notas, timbre, batida, transp=0, acordes=None):
    total = sum(d for _, d in notas) * batida + 3
    y = np.zeros(int(total * SR))
    pos = 0.0
    for nota, d in notas:
        f = freq(nota) * 2 ** (transp / 12)
        s = timbre(f, d * batida)
        i = int(pos * SR)
        fim = min(len(y), i + len(s))
        y[i:fim] += s[: fim - i] * (0.85 if d < 1 else 1.0)
        pos += d * batida
    if acordes:
        raiz = {'C': 'C3', 'F': 'F3', 'G': 'G3'}
        for k, a in enumerate(acordes * 3):
            i = int(k * 4 * batida * SR)
            if i >= len(y):
                break
            s = 0.28 * timbre(freq(raiz[a]) * 2 ** (transp / 12), 3.5 * batida)
            fim = min(len(y), i + len(s))
            y[i:fim] += s[: fim - i]
    return y


def ciclo(trecho, minutos, pausa=2.5):
    blocos, total = [], 0
    silencio = np.zeros(int(pausa * SR))
    while total < minutos * 60 * SR:
        blocos += [trecho, silencio]
        total += len(trecho) + len(silencio)
    y = np.concatenate(blocos)
    fade = int(6 * SR)
    y[-fade:] *= np.linspace(1, 0, fade)
    return y


def grava(nome, x, kbps):
    x = normaliza(x)
    fd, wav = tempfile.mkstemp(suffix='.wav')
    os.close(fd)
    from scipy.io import wavfile
    wavfile.write(wav, SR, (x * 32767).astype(np.int16))
    mp3 = os.path.join(OUT, nome + '.mp3')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-ar', str(SR), '-b:a', f'{kbps}k',
                    '-metadata', f'title={nome[3:]}', '-metadata', 'artist=Noites de Sossego', mp3], check=True)
    os.remove(wav)
    print(f'✓ {nome}.mp3  {os.path.getsize(mp3) / 1e6:.1f} MB')
    return mp3


arquivos = []
MIN = 10 * 60 + 4
arquivos.append(grava('01 Ruido branco', emenda(ruido('branco', MIN)), 48))
arquivos.append(grava('02 Ruido rosa', emenda(ruido('rosa', MIN)), 48))
arquivos.append(grava('03 Ruido marrom', emenda(ruido('marrom', MIN)), 48))
arquivos.append(grava('04 Shhh continuo', emenda(shhh(MIN)), 48))
arquivos.append(grava('05 Som do utero', emenda(utero(MIN)), 48))

b1 = reverb(melodia(BRAHMS, caixinha, 0.78, transp=12))
arquivos.append(grava('06 Caixinha de musica - Brahms', ciclo(b1, 8), 64))
b2 = reverb(melodia(BRILHA, caixinha, 0.8, transp=12, acordes=ACORDES_BRILHA))
arquivos.append(grava('07 Caixinha de musica - Brilha brilha', ciclo(b2, 8), 64))
b3 = reverb(melodia(BRAHMS, piano, 1.05, transp=-5), seg=2.8, mix=0.32)
arquivos.append(grava('08 Piano suave - Brahms', ciclo(b3, 8, pausa=3.5), 64))

leia = os.path.join(OUT, 'LEIA-ME.txt')
with open(leia, 'w', encoding='utf-8') as f:
    f.write('Kit Dorme Mais Rápido · Áudios\n\n'
            '1. Salve os arquivos no celular (ou no aparelho de som).\n'
            '2. Ative o modo REPETIR para tocar a noite toda. Os ruídos (01 a 05) foram emendados para repetir sem corte.\n'
            '3. Aparelho a pelo menos 2 metros do berço, em volume de conversa baixa.\n'
            '4. Use em modo avião: sem anúncios e sem notificações.\n\n'
            'Áudios sintetizados exclusivamente para o Noites de Sossego. Melodias de domínio público (Brahms e "Brilha, brilha, estrelinha"). Uso pessoal.\n')
if os.path.exists(SAIDA):
    os.remove(SAIDA)
with zipfile.ZipFile(SAIDA, 'w', zipfile.ZIP_STORED) as z:
    for a in arquivos + [leia]:
        z.write(a, os.path.basename(a))
print(f'zip: {os.path.getsize(SAIDA) / 1e6:.1f} MB')
