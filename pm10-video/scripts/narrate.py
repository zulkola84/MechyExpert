# Generate Malay narration per scene with gTTS, speed up slightly, write timing JSON.
import json, math, os, subprocess, sys
from gtts import gTTS
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
script = json.load(open(os.path.join(root, 'narration/script.json')))
out = os.path.join(root, 'public/narration'); os.makedirs(out, exist_ok=True)
LEAD, TAIL = 0.6, 1.2
timing = []
for s in script:
    raw = os.path.join(out, s['id'] + '_raw.mp3'); fin = os.path.join(out, s['id'] + '.mp3')
    gTTS(s['text'], lang='ms').save(raw)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', 'atempo=1.12,silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-16:TP=-1.5', '-ar', '44100', fin], check=True)
    os.remove(raw)
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', fin]))
    sec = max(s['base'], math.ceil(d + LEAD + TAIL))
    timing.append({'id': s['id'], 'sec': sec, 'voice': round(d, 2), 'text': s['text'], 'subtitle': s.get('subtitle', s['text'])})
    print(f"{s['id']:12s} voice {d:5.1f}s  scene {sec}s")
json.dump(timing, open(os.path.join(root, 'src/narration.json'), 'w'), ensure_ascii=False, indent=1)
print('total', sum(t['sec'] for t in timing))
