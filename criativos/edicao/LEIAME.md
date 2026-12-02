# Editor dos criativos em vídeo (Noites de Sossego)

1. Baixe a pasta do Drive para `drive/` (mesma estrutura: 01_stills, 02_videos_animados, 03_narracoes) e as trilhas para `mus/`.
2. `python3 prep_vo.py B01 ...` prepara a narração (corta silêncio, encurta pausas) e transcreve localmente (faster-whisper).
3. Ficha de cada criativo em `roteiros.py` (roteiro, cenas ancoradas na fala, cartões, trilha). Peças especiais em `especiais.py`.
4. `python3 montar.py B01 ...` gera `out/NDS_<ID>_9x16_v1.mp4` e `_4x5_v1.mp4`. `--so916` para revisar mais rápido.
5. `python3 folha.py <video> 1,5,10 folha.png` monta uma folha de quadros para revisão.
Fontes: Nunito (instâncias ExtraBold/SemiBold/Black geradas do variável do Google Fonts) e Inter.
