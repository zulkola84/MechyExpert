// Procedural ambient pad: C - Am - F - G, 94s, 44.1kHz stereo 16-bit WAV
const fs = require('fs');
const SR = 44100, DUR = Number(process.argv[3] || 95), N = SR * DUR;
const chords = [[261.63,329.63,392.0],[220.0,261.63,329.63],[174.61,220.0,261.63],[196.0,246.94,293.66]];
const bass = [65.41,55.0,87.31,98.0];
const L = new Float32Array(N), R = new Float32Array(N);
const barLen = 4 * SR;
for (let i = 0; i < N; i++) {
  const t = i / SR, bar = Math.floor(i / barLen) % 4, pos = (i % barLen) / barLen;
  const env = Math.min(1, pos * 6) * Math.min(1, (1 - pos) * 6);
  let l = 0, r = 0;
  chords[bar].forEach((f, k) => {
    l += Math.sin(2*Math.PI*f*t) * 0.08 + Math.sin(2*Math.PI*f*1.003*t) * 0.05;
    r += Math.sin(2*Math.PI*f*0.997*t) * 0.08 + Math.sin(2*Math.PI*f*2*t + k) * 0.02;
  });
  const b = Math.sin(2*Math.PI*bass[bar]*t) * 0.12;
  // soft plucked arpeggio
  const step = Math.floor(t * 4), stepPos = (t * 4) - step;
  const note = chords[bar][step % 3] * 2;
  const pluck = Math.sin(2*Math.PI*note*t) * Math.exp(-stepPos * 6) * 0.07;
  L[i] = (l + b) * env + pluck * 0.8;
  R[i] = (r + b) * env + pluck * 1.1;
}
const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF',0); buf.writeUInt32LE(36 + N*4,4); buf.write('WAVE',8); buf.write('fmt ',12);
buf.writeUInt32LE(16,16); buf.writeUInt16LE(1,20); buf.writeUInt16LE(2,22); buf.writeUInt32LE(SR,24);
buf.writeUInt32LE(SR*4,28); buf.writeUInt16LE(4,32); buf.writeUInt16LE(16,34); buf.write('data',36); buf.writeUInt32LE(N*4,40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.max(-1, Math.min(1, L[i])) * 30000 | 0, 44 + i*4);
  buf.writeInt16LE(Math.max(-1, Math.min(1, R[i])) * 30000 | 0, 46 + i*4);
}
fs.writeFileSync(process.argv[2], buf);
