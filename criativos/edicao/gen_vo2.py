"""Narração Jessica (mesma voz e configuração do geladinho e do ID Pet), com timestamps por caractere."""
import json, base64, sys, urllib.request, urllib.error
from v2_roteiros import ROT
CHAVES = ['/root/.secrets/eleven5', '/root/.secrets/eleven6']
VOZ = 'cgSgspJ2msm6clMCkdW9'
def tts(cid):
    t = ROT[cid]['texto']
    b = json.dumps({'text': t, 'model_id': 'eleven_v4', 'language_code': 'pt',
                    'voice_settings': {'stability': 0.35, 'similarity_boost': 0.8, 'style': 0.5, 'use_speaker_boost': True}}).encode()
    for k in CHAVES:
        K = open(k).read().strip()
        try:
            r = json.loads(urllib.request.urlopen(urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOZ}/with-timestamps?output_format=mp3_44100_128',
                                                                       data=b, headers={'xi-api-key': K, 'content-type': 'application/json'}), timeout=300).read())
            open(f'vo2/{cid}.mp3', 'wb').write(base64.b64decode(r['audio_base64']))
            json.dump({'alignment': r['alignment'], 'texto': t}, open(f'vo2/{cid}_ts.json', 'w'), ensure_ascii=False)
            print(cid, len(t), 'chars ok', k[-7:]); return
        except urllib.error.HTTPError as e:
            msg = e.read()[:200]; print(cid, 'falhou com', k[-7:], msg)
    raise SystemExit('sem crédito')
for c in sys.argv[1:]: tts(c)
