"""Transcrição local (Whisper small, CPU), sem gastar crédito. Saída no mesmo formato do scribe: {'text', 'words':[{'text','start','end','type'}]}."""
import subprocess, numpy as np
_m = None
def transcrever(f):
    global _m
    if _m is None:
        from faster_whisper import WhisperModel
        _m = WhisperModel('small', device='cpu', compute_type='int8')
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
    seg, _ = _m.transcribe(a, language='pt', word_timestamps=True, vad_filter=False, beam_size=5)
    ws = []
    for s in seg:
        for w in s.words:
            ws.append({'text': w.word.strip(), 'start': float(w.start), 'end': float(w.end), 'type': 'word'})
    return {'text': ' '.join(w['text'] for w in ws), 'words': ws}
