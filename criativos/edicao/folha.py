import sys, subprocess
from PIL import Image, ImageDraw
f, ts = sys.argv[1], [float(x) for x in sys.argv[2].split(',')]
ims = []
for t in ts:
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',f,'-frames:v','1','-vf','scale=270:-1','/tmp/claude-0/-home-user/91c61693-e5f8-50ae-81f8-05856e4f683f/scratchpad/nds/chk/_f.png'])
    im = Image.open('/tmp/claude-0/-home-user/91c61693-e5f8-50ae-81f8-05856e4f683f/scratchpad/nds/chk/_f.png').convert('RGB'); ImageDraw.Draw(im).text((6,6),f'{t:.1f}s',fill=(255,0,0)); ims.append(im)
c = Image.new('RGB', (sum(i.width for i in ims), ims[0].height), 'white'); x = 0
for i in ims: c.paste(i, (x, 0)); x += i.width
c.save(sys.argv[3])
