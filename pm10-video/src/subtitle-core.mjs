// Shared by the video (src/subtitles.ts) and the .srt exporter (scripts/srt.mjs).
export const FPS = 30;
export const VOICE_START = 18; // frames into each scene before narration begins
const MAX_CHARS = 62;

// Split narration into short lines: break at sentence ends and commas, merge pieces up to MAX_CHARS.
const chunk = (text) => {
	const pieces = (text.match(/[^.,!?:]+[.,!?:]?/g) || [text]).map((p) => p.trim()).filter(Boolean);
	const out = [];
	for (const p of pieces) {
		const last = out[out.length - 1];
		const endsSentence = last && /[.!?]$/.test(last);
		if (last && !endsSentence && (last + ' ' + p).length <= MAX_CHARS) out[out.length - 1] = last + ' ' + p;
		else out.push(p);
	}
	return out;
};

// Absolute-frame cues; timing within each voice clip is shared out by character count.
export const buildCues = (narration) => {
	const cues = [];
	let sceneStart = 0;
	for (const s of narration) {
		const lines = chunk(s.subtitle || s.text);
		const total = lines.reduce((a, l) => a + l.length, 0);
		let t = sceneStart + VOICE_START;
		for (const l of lines) {
			const len = (l.length / total) * s.voice * FPS;
			cues.push({start: Math.round(t), end: Math.round(t + len), text: l});
			t += len;
		}
		sceneStart += s.sec * FPS;
	}
	return cues;
};
