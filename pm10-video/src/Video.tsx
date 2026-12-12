import React from 'react';
import {
	AbsoluteFill,
	Audio,
	Sequence,
	interpolate,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
	Easing,
} from 'remotion';
import {Anwar, Aina, C} from './characters';
import narration from './narration.json';
import {CUES, VOICE_START} from './subtitles';

const FONT = 'Inter, "DejaVu Sans", sans-serif';
const FPS = 30;

// Scene lengths come from the narration timing (scripts/narrate.py)
export const SCENES: {id: string; sec: number; voice: number}[] = narration;
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.sec * FPS, 0);

// ---------- helpers ----------
const useSpring = (delay = 0, damping = 14) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: frame - delay, fps, config: {damping}});
};

const SceneFade: React.FC<{dur: number; children: React.ReactNode; bg?: string}> = ({dur, children, bg}) => {
	const frame = useCurrentFrame();
	const o = interpolate(frame, [0, 12, dur - 12, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return <AbsoluteFill style={{opacity: o, background: bg, fontFamily: FONT}}>{children}</AbsoluteFill>;
};

const Stripes: React.FC<{opacity?: number}> = ({opacity = 0.08}) => (
	<AbsoluteFill style={{opacity}}>
		{Array.from({length: 14}).map((_, i) => (
			<div key={i} style={{position: 'absolute', left: 0, right: 0, top: (i * 1080) / 14, height: 1080 / 14, background: i % 2 === 0 ? C.red : C.white}} />
		))}
	</AbsoluteFill>
);

const Heading: React.FC<{text: string; color?: string; delay?: number; x?: number; y?: number}> = ({text, color = C.blue, delay = 0, x = 120, y = 90}) => {
	const s = useSpring(delay);
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translateX(${(1 - s) * -80}px)`, opacity: s}}>
			<div style={{fontSize: 76, fontWeight: 900, color, letterSpacing: -1}}>{text}</div>
			<div style={{width: 220 * s, height: 10, background: C.red, borderRadius: 5, marginTop: 8}} />
		</div>
	);
};

const Card: React.FC<{children: React.ReactNode; delay: number; x: number; y: number; w: number; accent?: string; dark?: boolean}> = ({children, delay, x, y, w, accent = C.yellow, dark}) => {
	const s = useSpring(delay);
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				width: w,
				transform: `translateX(${(1 - s) * 120}px)`,
				opacity: s,
				background: dark ? 'rgba(255,255,255,0.08)' : C.white,
				borderLeft: `14px solid ${accent}`,
				borderRadius: 20,
				padding: '26px 34px',
				boxShadow: dark ? 'none' : '0 18px 40px rgba(1,0,102,0.15)',
				color: dark ? C.white : C.blue,
				fontSize: 40,
				fontWeight: 600,
				lineHeight: 1.3,
			}}
		>
			{children}
		</div>
	);
};

const Small: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = '#55607F'}) => (
	<div style={{fontSize: 28, fontWeight: 500, color, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 2}}>{children}</div>
);

const Pop: React.FC<{delay: number; x: number; y: number; children: React.ReactNode}> = ({delay, x, y, children}) => {
	const s = useSpring(delay, 10);
	return <div style={{position: 'absolute', left: x, top: y, transform: `scale(${s})`, opacity: Math.min(1, s * 2)}}>{children}</div>;
};

const Crescent: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 200 200">
		<circle cx="85" cy="100" r="70" fill={C.yellow} />
		<circle cx="105" cy="100" r="58" fill={C.blue} />
		<polygon
			fill={C.yellow}
			points={Array.from({length: 28})
				.map((_, i) => {
					const r = i % 2 === 0 ? 42 : 18;
					const a = (Math.PI * i) / 14 - Math.PI / 2;
					return `${150 + r * Math.cos(a)},${100 + r * Math.sin(a)}`;
				})
				.join(' ')}
		/>
	</svg>
);

// ---------- scenes ----------
const S1Tajuk: React.FC<{dur: number}> = ({dur}) => {
	const frame = useCurrentFrame();
	const stripe = interpolate(frame, [0, 30], [-1920, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const t = useSpring(20);
	const sub = useSpring(40);
	const a = useSpring(55, 12);
	return (
		<SceneFade dur={dur} bg={C.blue}>
			<div style={{position: 'absolute', left: stripe, top: 0, width: 1920, height: 1080}}>
				<Stripes opacity={0.1} />
			</div>
			<div style={{position: 'absolute', right: 140, top: 110, transform: `rotate(${frame * 0.4}deg)`, opacity: 0.9}}>
				<Crescent size={220} />
			</div>
			<div style={{position: 'absolute', left: 130, top: 300, transform: `translateY(${(1 - t) * 80}px)`, opacity: t}}>
				<div style={{fontSize: 40, color: C.yellow, fontWeight: 700, letterSpacing: 8}}>MENGENALI</div>
				<div style={{fontSize: 118, color: C.white, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2}}>
					PERDANA MENTERI
					<br />
					MALAYSIA <span style={{color: C.yellow}}>KE-10</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: 134, top: 640, opacity: sub, transform: `translateY(${(1 - sub) * 40}px)`}}>
				<div style={{display: 'inline-block', background: C.red, color: C.white, fontSize: 52, fontWeight: 800, padding: '14px 34px', borderRadius: 16}}>
					Dato&apos; Seri Anwar Ibrahim
				</div>
			</div>
			<div style={{position: 'absolute', right: 70, bottom: 30, transform: `translateY(${(1 - a) * 600}px)`}}>
				<Anwar wave={frame > 70} scale={1.35} />
			</div>
		</SceneFade>
	);
};

const MapMY: React.FC<{pin: number}> = ({pin}) => (
	<svg width="620" height="720" viewBox="0 0 620 720">
		{/* stylised Peninsular Malaysia */}
		<path
			d="M150 40 Q200 20 250 60 Q300 80 330 150 Q380 200 420 300 Q470 380 470 470 Q480 560 520 620 Q500 680 430 690 Q360 660 320 590 Q280 520 250 460 Q210 380 190 300 Q170 220 140 160 Q120 90 150 40 Z"
			fill="#2E9E5B"
			stroke="#1E7A44"
			strokeWidth="6"
		/>
		{/* Penang island */}
		<ellipse cx="118" cy="168" rx="16" ry="22" fill="#2E9E5B" stroke="#1E7A44" strokeWidth="4" />
		<g transform={`translate(160 ${200 - (1 - pin) * 260})`} opacity={pin > 0.01 ? 1 : 0}>
			<path d="M0 0 C-30 -40 -30 -80 0 -80 C30 -80 30 -40 0 0 Z" fill={C.red} />
			<circle cx="0" cy="-52" r="11" fill={C.white} />
		</g>
		<circle cx="160" cy="200" r={14 * pin} fill="none" stroke={C.red} strokeWidth="4" opacity={pin} />
	</svg>
);

const S2Lahir: React.FC<{dur: number}> = ({dur}) => {
	const pin = useSpring(25, 8);
	return (
		<SceneFade dur={dur} bg={C.cream}>
			<Heading text="Kelahiran" />
			<div style={{position: 'absolute', left: 560, top: 230}}>
				<MapMY pin={pin} />
			</div>
			<Card delay={45} x={1180} y={300} w={640}>
				<Small>Tarikh lahir</Small>
				<div style={{fontSize: 64, fontWeight: 900}}>10 Ogos 1947</div>
			</Card>
			<Card delay={Math.round(dur * 0.45)} x={1180} y={520} w={640} accent={C.red}>
				<Small>Tempat</Small>
				Cherok Tok Kun, Bukit Mertajam, <b>Pulau Pinang</b>
			</Card>
			<div style={{position: 'absolute', left: 60, bottom: 20}}>
				<Aina talking point scale={1.15} />
			</div>
		</SceneFade>
	);
};

const UniIcon = () => (
	<svg width="300" height="240" viewBox="0 0 300 240">
		<polygon points="150,10 290,80 10,80" fill={C.blue} />
		{[40, 95, 150, 205, 260].map((x) => (
			<rect key={x} x={x - 12} y="90" width="24" height="110" fill={C.white} stroke={C.blue} strokeWidth="4" />
		))}
		<rect x="10" y="200" width="280" height="30" fill={C.blue} />
	</svg>
);
const CapIcon = () => (
	<svg width="240" height="200" viewBox="0 0 240 200">
		<polygon points="120,20 235,70 120,120 5,70" fill="#1A1A1A" />
		<path d="M55 95 L55 150 Q120 185 185 150 L185 95 L120 125 Z" fill="#333" />
		<line x1="200" y1="78" x2="200" y2="150" stroke={C.yellow} strokeWidth="6" />
		<circle cx="200" cy="155" r="10" fill={C.yellow} />
	</svg>
);
const GroupIcon = () => (
	<svg width="260" height="200" viewBox="0 0 260 200">
		{[60, 130, 200].map((x, i) => (
			<g key={x}>
				<circle cx={x} cy={i === 1 ? 55 : 75} r="32" fill={i === 1 ? C.red : '#4A90D9'} />
				<rect x={x - 42} y={i === 1 ? 95 : 115} width="84" height="90" rx="40" fill={i === 1 ? C.red : '#4A90D9'} />
			</g>
		))}
	</svg>
);

const S3Pendidikan: React.FC<{dur: number}> = ({dur}) => (
	<SceneFade dur={dur} bg="#EAF2FF">
		<Heading text="Pendidikan & Aktivisme" />
		<Pop delay={20} x={560} y={260}>
			<UniIcon />
		</Pop>
		<Pop delay={35} x={900} y={280}>
			<CapIcon />
		</Pop>
		<Pop delay={Math.round(dur * 0.5)} x={1230} y={280}>
			<GroupIcon />
		</Pop>
		<Card delay={60} x={520} y={580} w={620}>
			<Small>Pengajian</Small>
			Universiti Malaya
			<div style={{fontSize: 30, fontWeight: 500, color: '#55607F'}}>Ijazah Pengajian Melayu</div>
		</Card>
		<Card delay={Math.round(dur * 0.5) + 15} x={1180} y={580} w={640} accent={C.red}>
			<Small>1971</Small>
			Pengasas bersama <b>ABIM</b>
			<div style={{fontSize: 30, fontWeight: 500, color: '#55607F'}}>Angkatan Belia Islam Malaysia</div>
		</Card>
		<div style={{position: 'absolute', left: 60, bottom: 20}}>
			<Aina talking point scale={1.15} />
		</div>
	</SceneFade>
);

const TIMELINE = [
	{y: '1982', t: 'Menyertai UMNO'},
	{y: '1983', t: 'Menteri Kebudayaan, Belia & Sukan'},
	{y: '1984', t: 'Menteri Pertanian'},
	{y: '1986', t: 'Menteri Pendidikan'},
	{y: '1991', t: 'Menteri Kewangan'},
	{y: '1993', t: 'Timbalan Perdana Menteri'},
];

const S4Kerjaya: React.FC<{dur: number}> = ({dur}) => {
	const frame = useCurrentFrame();
	const line = interpolate(frame, [20, 80], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
	const x0 = 170;
	const span = 1580;
	return (
		<SceneFade dur={dur} bg={C.cream}>
			<Heading text="Kerjaya dalam Kerajaan" />
			<div style={{position: 'absolute', left: x0, top: 560, width: span * line, height: 12, background: C.blue, borderRadius: 6}} />
			{TIMELINE.map((it, i) => {
				const x = x0 + (span / (TIMELINE.length - 1)) * i;
				const d = i === 0 ? 30 : i === 5 ? Math.round(dur * 0.78) : Math.round(dur * 0.22) + (i - 1) * Math.round(dur * 0.11);
				const up = i % 2 === 0;
				return (
					<React.Fragment key={it.y}>
						<Pop delay={d} x={x - 30} y={536}>
							<div style={{width: 60, height: 60, borderRadius: 30, background: i === 5 ? C.red : C.yellow, border: `8px solid ${C.blue}`}} />
						</Pop>
						<Pop delay={d + 8} x={x - 150} y={up ? 300 : 640}>
							<div style={{width: 300, textAlign: 'center'}}>
								<div style={{fontSize: 58, fontWeight: 900, color: i === 5 ? C.red : C.blue}}>{it.y}</div>
								<div style={{fontSize: 30, fontWeight: 600, color: '#2A3355', lineHeight: 1.25}}>{it.t}</div>
							</div>
						</Pop>
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', right: 40, bottom: 10, opacity: interpolate(frame, [dur * 0.78, dur * 0.78 + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
				<Anwar talking scale={0.55} />
			</div>
		</SceneFade>
	);
};

const S5Reformasi: React.FC<{dur: number}> = ({dur}) => {
	const frame = useCurrentFrame();
	const light = interpolate(frame, [dur * 0.45, dur * 0.6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const bg = `linear-gradient(180deg, rgb(${20 + light * 200},${22 + light * 190},${50 + light * 170}) 0%, rgb(${10 + light * 245},${10 + light * 238},${40 + light * 191}) 100%)`;
	const sunY = interpolate(light, [0, 1], [1000, 620]);
	const items = [
		{d: 20, a: '1998', t: 'Dipecat daripada kerajaan; lahirnya gerakan Reformasi'},
		{d: Math.round(dur * 0.33), a: '1999 & 2015', t: 'Dua kali dipenjarakan'},
		{d: Math.round(dur * 0.48), a: '2018', t: 'Menerima pengampunan diraja penuh'},
		{d: Math.round(dur * 0.68), a: '2018', t: 'Dipilih sebagai Presiden PKR'},
	];
	const dark = light < 0.5;
	return (
		<SceneFade dur={dur} bg={bg}>
			<div style={{position: 'absolute', left: 1500, top: sunY, width: 260, height: 260, borderRadius: 130, background: C.yellow, boxShadow: `0 0 120px 40px rgba(255,204,0,${0.5 * light})`}} />
			<Heading text="Cabaran & Reformasi" color={dark ? C.white : C.blue} />
			{items.map((it, i) => (
				<Card key={i} delay={it.d} x={120} y={250 + i * 175} w={1100} dark={dark} accent={i < 2 ? C.red : C.yellow}>
					<span style={{color: dark ? C.yellow : C.red, fontWeight: 900, marginRight: 20}}>{it.a}</span>
					{it.t}
				</Card>
			))}
		</SceneFade>
	);
};

const Ballot: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<svg width="360" height="360" viewBox="0 0 360 360">
			{[0, 1, 2].map((i) => {
				const y = interpolate((frame + i * 25) % 75, [0, 60], [-40, 130], {extrapolateRight: 'clamp'});
				return <rect key={i} x={140 + i * 10} y={y} width="70" height="90" fill="#fff" stroke="#999" strokeWidth="3" />;
			})}
			<rect x="40" y="140" width="280" height="200" rx="12" fill={C.blue} />
			<rect x="120" y="140" width="120" height="14" fill="#000" />
			<text x="180" y="265" textAnchor="middle" fontSize="54" fontWeight="900" fill={C.yellow} fontFamily={FONT}>
				PRU15
			</text>
		</svg>
	);
};

const Confetti: React.FC<{start: number}> = ({start}) => {
	const frame = useCurrentFrame() - start;
	if (frame < 0) return null;
	return (
		<AbsoluteFill>
			{Array.from({length: 60}).map((_, i) => {
				const x = (i * 137) % 1920;
				const y = -40 + ((frame * (6 + (i % 5))) % 1200);
				const col = [C.red, C.yellow, C.blue, C.white][i % 4];
				return <div key={i} style={{position: 'absolute', left: x, top: y, width: 18, height: 28, background: col, transform: `rotate(${frame * (i % 7) * 3}deg)`}} />;
			})}
		</AbsoluteFill>
	);
};

const S6PRU: React.FC<{dur: number}> = ({dur}) => {
	const frame = useCurrentFrame();
	const flipAt = Math.round(dur * 0.4);
	const flip = useSpring(flipAt, 12);
	return (
		<SceneFade dur={dur} bg="#EAF2FF">
			<Heading text="PRU-15 & Angkat Sumpah" />
			<Pop delay={10} x={140} y={300}>
				<Ballot />
			</Pop>
			<Card delay={50} x={140} y={720} w={560}>
				<Small>19 November 2022</Small>
				Parlimen tergantung
			</Card>
			<div
				style={{
					position: 'absolute',
					left: 780,
					top: 270,
					width: 640,
					transform: `perspective(1200px) rotateY(${(1 - flip) * 90}deg)`,
					opacity: flip > 0.05 ? 1 : 0,
					background: C.blue,
					color: C.white,
					borderRadius: 28,
					padding: '40px 46px',
					boxShadow: '0 25px 60px rgba(1,0,102,0.35)',
				}}
			>
				<div style={{fontSize: 34, color: C.yellow, fontWeight: 800, letterSpacing: 3}}>24 NOVEMBER 2022</div>
				<div style={{fontSize: 52, fontWeight: 900, lineHeight: 1.15, marginTop: 10}}>Angkat sumpah sebagai Perdana Menteri ke-10</div>
				<div style={{fontSize: 32, marginTop: 16, opacity: 0.85}}>di Istana Negara, Kuala Lumpur</div>
				<div style={{marginTop: 24, display: 'inline-block', background: C.red, padding: '10px 24px', borderRadius: 12, fontSize: 34, fontWeight: 800}}>
					Kerajaan Perpaduan
				</div>
			</div>
			<div style={{position: 'absolute', right: 40, bottom: 20, transform: `translateY(${(1 - useSpring(flipAt + 30)) * 600}px)`}}>
				<Anwar wave={frame > flipAt + 60} scale={1.05} />
			</div>
			<Confetti start={Math.round(dur * 0.85)} />
		</SceneFade>
	);
};

const VALUES = ['Kemampanan', 'Kesejahteraan', 'Daya Cipta', 'Hormat', 'Keyakinan', 'Ihsan'];
const COLORS = [C.red, '#2E9E5B', '#E58A00', '#4A90D9', '#7A3FB0', '#D63384'];

const S7Madani: React.FC<{dur: number}> = ({dur}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const center = useSpring(10, 10);
	const cx = 960;
	const cy = 560;
	return (
		<SceneFade dur={dur} bg={C.blue}>
			<Stripes opacity={0.05} />
			<Heading text="Malaysia MADANI" color={C.white} />
			<div style={{position: 'absolute', left: cx - 170, top: cy - 170, width: 340, height: 340, borderRadius: 170, background: C.yellow, transform: `scale(${center})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', boxShadow: '0 0 80px rgba(255,204,0,0.5)'}}>
				<div style={{fontSize: 30, fontWeight: 800, color: C.blue, letterSpacing: 4}}>MALAYSIA</div>
				<div style={{fontSize: 74, fontWeight: 900, color: C.blue}}>MADANI</div>
				<div style={{fontSize: 24, fontWeight: 600, color: C.blue}}>dilancar Jan 2023</div>
			</div>
			{VALUES.map((v, i) => {
				const s = spring({frame: frame - Math.round(dur * 0.4) - i * 30, fps, config: {damping: 13}});
				const ang = (i / VALUES.length) * Math.PI * 2 - Math.PI / 2 + frame * 0.002 + (1 - s) * 1.5;
				const r = 360 * s;
				const x = cx + Math.cos(ang) * r * 1.45;
				const y = cy + Math.sin(ang) * r * 0.85;
				return (
					<div key={v} style={{position: 'absolute', left: x - 140, top: y - 45, width: 280, height: 90, borderRadius: 45, background: COLORS[i], color: C.white, fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: s, boxShadow: '0 10px 30px rgba(0,0,0,0.3)'}}>
						{v}
					</div>
				);
			})}
		</SceneFade>
	);
};

const PMS = [
	'Tunku Abdul Rahman',
	'Abdul Razak Hussein',
	'Hussein Onn',
	'Mahathir Mohamad',
	'Abdullah Ahmad Badawi',
	'Najib Razak',
	'Mahathir Mohamad',
	'Muhyiddin Yassin',
	'Ismail Sabri Yaakob',
	'Anwar Ibrahim',
];

const S8Senarai: React.FC<{dur: number}> = ({dur}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return (
		<SceneFade dur={dur} bg={C.cream}>
			<Heading text="10 Perdana Menteri Malaysia" />
			{PMS.map((n, i) => {
				const s = spring({frame: frame - 15 - i * 12, fps, config: {damping: 12}});
				const last = i === 9;
				const glow = last ? interpolate(frame, [140, 170], [1, 1.18], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
				const col = i % 5;
				const row = Math.floor(i / 5);
				return (
					<div key={i} style={{position: 'absolute', left: 120 + col * 345, top: 290 + row * 360, width: 310, textAlign: 'center', transform: `scale(${s * glow})`, opacity: s}}>
						<div style={{margin: '0 auto', width: 170, height: 170, borderRadius: 85, background: last ? C.red : C.blue, color: last ? C.yellow : C.white, fontSize: 84, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `10px solid ${C.yellow}`, boxShadow: last ? '0 0 50px rgba(204,0,1,0.6)' : 'none'}}>
							{i + 1}
						</div>
						<div style={{marginTop: 18, fontSize: 30, fontWeight: last ? 900 : 600, color: last ? C.red : C.blue}}>{n}</div>
					</div>
				);
			})}
		</SceneFade>
	);
};

const S9Penutup: React.FC<{dur: number}> = ({dur}) => {
	const frame = useCurrentFrame();
	const t = useSpring(5);
	const end = interpolate(frame, [dur - 30, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<SceneFade dur={dur + 12} bg={C.blue}>
			<Stripes opacity={0.08} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', color: C.white, transform: `scale(${t})`}}>
				<div style={{fontSize: 96, fontWeight: 900}}>Terima kasih kerana menonton!</div>
				<div style={{fontSize: 40, color: C.yellow, fontWeight: 700, marginTop: 10}}>Perdana Menteri Malaysia Ke-10 · Dato&apos; Seri Anwar Ibrahim</div>
			</div>
			<div style={{position: 'absolute', left: 760, bottom: 125}}>
				<Aina talking scale={1.05} />
			</div>
			<div style={{position: 'absolute', left: 980, bottom: 125}}>
				<Anwar wave scale={1.05} />
			</div>
			<AbsoluteFill style={{background: '#000', opacity: end}} />
		</SceneFade>
	);
};

const MAP: Record<string, React.FC<{dur: number}>> = {
	tajuk: S1Tajuk,
	lahir: S2Lahir,
	pendidikan: S3Pendidikan,
	kerjaya: S4Kerjaya,
	reformasi: S5Reformasi,
	pru15: S6PRU,
	madani: S7Madani,
	senarai: S8Senarai,
	penutup: S9Penutup,
};

export const PM10Video: React.FC = () => {
	let from = 0;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<Audio src={staticFile('music.wav')} volume={(f) => interpolate(f, [0, 30, TOTAL_FRAMES - 60, TOTAL_FRAMES], [0, 0.18, 0.18, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
			{SCENES.map((s) => {
				const dur = s.sec * FPS;
				const Comp = MAP[s.id];
				const el = (
					<Sequence key={s.id} from={from} durationInFrames={dur} name={s.id}>
						<Comp dur={dur} />
						<Sequence from={VOICE_START} name={`suara-${s.id}`}>
							<Audio src={staticFile(`narration/${s.id}.mp3`)} volume={1} />
						</Sequence>
					</Sequence>
				);
				from += dur;
				return el;
			})}
			<Subtitles />
		</AbsoluteFill>
	);
};

// ---------- Burned-in subtitles ----------
const Subtitles: React.FC = () => {
	const frame = useCurrentFrame();
	const cue = CUES.find((c) => frame >= c.start && frame < c.end);
	if (!cue) return null;
	const o = interpolate(frame, [cue.start, cue.start + 4, cue.end - 4, cue.end], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 46, fontFamily: FONT, pointerEvents: 'none'}}>
			<div
				style={{
					opacity: o,
					maxWidth: 1100,
					background: 'rgba(0,0,0,0.74)',
					color: '#FFFFFF',
					fontSize: 44,
					fontWeight: 600,
					lineHeight: 1.3,
					textAlign: 'center',
					padding: '12px 30px',
					borderRadius: 14,
				}}
			>
				{cue.text}
			</div>
		</AbsoluteFill>
	);
};

// ---------- Character design sheet (still) ----------
export const CharacterSheet: React.FC = () => (
	<AbsoluteFill style={{background: C.cream, fontFamily: FONT}}>
		<div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 130, background: C.blue, color: C.white, display: 'flex', alignItems: 'center', padding: '0 70px', fontSize: 56, fontWeight: 900}}>
			Reka Bentuk Watak <span style={{color: C.yellow, marginLeft: 20}}>· PM Malaysia Ke-10</span>
		</div>
		<div style={{position: 'absolute', left: 60, top: 200}}>
			<Anwar scale={1.25} />
		</div>
		<div style={{position: 'absolute', left: 500, top: 200}}>
			<Anwar scale={0.75} wave talking offset={12} />
			<div style={{fontSize: 22, color: '#55607F', textAlign: 'center'}}>Animasi: bernafas · beralun · melantun</div>
		</div>
		<div style={{position: 'absolute', left: 60, top: 890, width: 760, fontSize: 24, color: C.blue, lineHeight: 1.4}}>
			<b style={{fontSize: 32}}>Anwar Ibrahim</b> — gaya karikatur 3D: songkok hitam, cermin mata, baju Melayu biru muda, samping songket biru-emas, pin bendera, melambai mesra.
		</div>
		<div style={{position: 'absolute', left: 1040, top: 425}}>
			<Aina scale={1.25} />
		</div>
		<div style={{position: 'absolute', left: 1400, top: 335}}>
			<Aina scale={0.75} point talking offset={20} />
			<div style={{fontSize: 22, color: '#55607F', textAlign: 'center'}}>Animasi: bernafas · beralun · melantun</div>
		</div>
		<div style={{position: 'absolute', left: 1000, top: 890, width: 820, fontSize: 24, color: C.blue, lineHeight: 1.4}}>
			<b style={{fontSize: 32}}>Aina (pencerita)</b> — pelajar gaya 3D: tudung & baju kurung bunga merah jambu, tanda nama, memegang buku “Kisah Dato’ Seri Anwar Ibrahim”.
		</div>
		<div style={{position: 'absolute', left: 1640, top: 300, width: 220, fontSize: 24, color: C.blue, lineHeight: 1.35}}>
			<b>Nisbah ketinggian</b>
			<br />Aina ≈ 65% ketinggian Dato&apos; Seri (kanak-kanak sekolah rendah)
		</div>
		<div style={{position: 'absolute', right: 60, top: 160, display: 'flex', gap: 14}}>
			{[C.blue, C.red, C.yellow, '#8EC1E8', '#C9A24A', '#F4B8C8'].map((c) => (
				<div key={c} style={{width: 56, height: 56, borderRadius: 28, background: c, border: '3px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,0.2)'}} />
			))}
		</div>
	</AbsoluteFill>
);
