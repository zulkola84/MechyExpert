// Export the burned-in subtitles as an .srt file: node scripts/srt.mjs out/file.srt
import fs from 'fs';
import {buildCues, FPS} from '../src/subtitle-core.mjs';
const narration = JSON.parse(fs.readFileSync(new URL('../src/narration.json', import.meta.url)));
const ts = (f) => {
	const ms = Math.round((f / FPS) * 1000);
	const p = (n, w = 2) => String(n).padStart(w, '0');
	return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
const srt = buildCues(narration).map((c, i) => `${i + 1}\n${ts(c.start)} --> ${ts(c.end)}\n${c.text}\n`).join('\n');
fs.writeFileSync(process.argv[2], srt);
console.log(`${buildCues(narration).length} cues -> ${process.argv[2]}`);
