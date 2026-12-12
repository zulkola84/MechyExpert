import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';

export const C = {
	blue: '#010066',
	blue2: '#0A1A8F',
	red: '#CC0001',
	yellow: '#FFCC00',
	white: '#FFFFFF',
	cream: '#FFF8E7',
};

// Blink: closed for 4 frames every ~3.3s, offset per character
const useBlink = (offset: number) => {
	const f = (useCurrentFrame() + offset) % 100;
	return f > 95 ? 0.1 : 1;
};

type CharProps = {
	talking?: boolean;
	wave?: boolean;
	point?: boolean;
	scale?: number;
	offset?: number;
};

export const Anwar: React.FC<CharProps> = ({talking, wave, scale = 1, offset = 0}) => {
	const frame = useCurrentFrame() + offset;
	const blink = useBlink(offset);
	const breathe = Math.sin(frame / 18) * 3;
	const mouth = talking ? 4 + Math.abs(Math.sin(frame / 3)) * 10 : 4;
	const waveAngle = wave ? Math.sin(frame / 5) * 18 - 20 : 0;
	const skin = '#C68A5E';
	const skinShade = '#A8704A';
	const suit = '#1B2A4A';
	return (
		<svg width={380 * scale} height={520 * scale} viewBox="-30 0 380 520" style={{overflow: "visible"}}>
			{/* shadow */}
			<ellipse cx="160" cy="505" rx="110" ry="12" fill="rgba(0,0,0,0.25)" />
			<g transform={`translate(0 ${breathe * 0.4})`}>
				{/* legs */}
				<rect x="105" y="400" width="45" height="100" rx="10" fill="#141E36" />
				<rect x="170" y="400" width="45" height="100" rx="10" fill="#141E36" />
				<ellipse cx="125" cy="498" rx="32" ry="10" fill="#0A0A0A" />
				<ellipse cx="195" cy="498" rx="32" ry="10" fill="#0A0A0A" />
				{/* left arm (static) */}
				<rect x="52" y="250" width="44" height="150" rx="22" fill={suit} />
				<circle cx="74" cy="402" r="20" fill={skin} />
				{/* torso */}
				<path d="M80 250 Q80 225 110 218 L210 218 Q240 225 240 250 L245 420 L75 420 Z" fill={suit} />
				{/* shirt + tie */}
				<path d="M135 218 L160 290 L185 218 Z" fill="#FFFFFF" />
				<path d="M152 228 L168 228 L172 300 L160 318 L148 300 Z" fill={C.red} />
				<path d="M152 228 L168 228 L164 240 L156 240 Z" fill="#A00000" />
				{/* lapels */}
				<path d="M135 218 L160 300 L130 260 Z" fill="#263862" />
				<path d="M185 218 L160 300 L190 260 Z" fill="#263862" />
				{/* flag pin */}
				<rect x="196" y="262" width="18" height="12" fill={C.white} stroke="#ccc" strokeWidth="1" />
				<rect x="196" y="262" width="18" height="2" fill={C.red} />
				<rect x="196" y="266" width="18" height="2" fill={C.red} />
				<rect x="196" y="270" width="18" height="2" fill={C.red} />
				<rect x="196" y="262" width="8" height="7" fill={C.blue} />
				{/* buttons */}
				<circle cx="160" cy="345" r="4" fill="#0E1730" />
				<circle cx="160" cy="375" r="4" fill="#0E1730" />
				{/* right arm (waving) */}
				<g transform={`rotate(${waveAngle * (wave ? 1 : 0) + (wave ? -140 : 0)} 245 255)`}>
					<rect x="224" y="250" width="44" height="150" rx="22" fill={suit} />
					<circle cx="246" cy="402" r="20" fill={skin} />
				</g>
				{/* neck */}
				<rect x="142" y="190" width="36" height="34" fill={skinShade} />
				{/* head */}
				<g transform={`translate(0 ${breathe * 0.3})`}>
					<ellipse cx="160" cy="135" rx="72" ry="82" fill={skin} />
					{/* ears */}
					<ellipse cx="88" cy="140" rx="12" ry="20" fill={skinShade} />
					<ellipse cx="232" cy="140" rx="12" ry="20" fill={skinShade} />
					{/* white side hair */}
					<path d="M90 110 Q86 150 98 168 L104 120 Z" fill="#E8E8E8" />
					<path d="M230 110 Q234 150 222 168 L216 120 Z" fill="#E8E8E8" />
					{/* songkok */}
					<path d="M92 92 L98 40 Q160 20 222 40 L228 92 Q160 80 92 92 Z" fill="#111111" />
					<path d="M92 92 Q160 80 228 92 L228 98 Q160 86 92 98 Z" fill="#2A2A2A" />
					{/* eyebrows */}
					<path d="M112 112 Q130 102 148 110" stroke="#BDBDBD" strokeWidth="7" fill="none" strokeLinecap="round" />
					<path d="M172 110 Q190 102 208 112" stroke="#BDBDBD" strokeWidth="7" fill="none" strokeLinecap="round" />
					{/* eyes */}
					<ellipse cx="130" cy="132" rx="7" ry={8 * blink} fill="#2B1B10" />
					<ellipse cx="190" cy="132" rx="7" ry={8 * blink} fill="#2B1B10" />
					{/* glasses */}
					<rect x="106" y="114" width="48" height="36" rx="12" fill="rgba(255,255,255,0.12)" stroke="#5A5A5A" strokeWidth="3.5" />
					<rect x="166" y="114" width="48" height="36" rx="12" fill="rgba(255,255,255,0.12)" stroke="#5A5A5A" strokeWidth="3.5" />
					<path d="M154 128 Q160 123 166 128" stroke="#5A5A5A" strokeWidth="3.5" fill="none" />
					{/* nose */}
					<path d="M160 140 Q152 165 160 170 Q166 170 168 166" stroke={skinShade} strokeWidth="4" fill="none" strokeLinecap="round" />
					{/* cheeks */}
					<circle cx="118" cy="168" r="10" fill="#D9795A" opacity="0.35" />
					<circle cx="202" cy="168" r="10" fill="#D9795A" opacity="0.35" />
					{/* mouth */}
					<path d={`M136 184 Q160 ${184 + mouth * 1.6} 184 184`} fill="#7A2E22" stroke="#5A1E16" strokeWidth="3" />
					<path d="M140 185 Q160 189 180 185" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity={talking ? 0.9 : 0} />
				</g>
			</g>
		</svg>
	);
};

export const Aina: React.FC<CharProps> = ({talking, point, scale = 1, offset = 37}) => {
	const frame = useCurrentFrame() + offset;
	const blink = useBlink(offset);
	const nod = Math.sin(frame / 14) * 2.5;
	const mouth = talking ? 3 + Math.abs(Math.sin(frame / 3.2)) * 9 : 3;
	const pointAngle = point ? interpolate(Math.sin(frame / 20), [-1, 1], [-112, -100]) : 0;
	const skin = '#E2A97E';
	return (
		<svg width={320 * scale} height={440 * scale} viewBox="-10 0 320 440" style={{overflow: "visible"}}>
			<ellipse cx="130" cy="428" rx="85" ry="10" fill="rgba(0,0,0,0.22)" />
			{/* legs / skirt */}
			<path d="M70 300 L190 300 L205 420 L55 420 Z" fill="#1E3A6E" />
			<ellipse cx="95" cy="422" rx="25" ry="8" fill="#222" />
			<ellipse cx="165" cy="422" rx="25" ry="8" fill="#222" />
			{/* left arm holding tablet */}
			<rect x="38" y="200" width="36" height="110" rx="18" fill={C.yellow} />
			<rect x="40" y="260" width="58" height="76" rx="8" fill="#333" />
			<rect x="45" y="266" width="48" height="62" rx="5" fill="#7FD3FF" />
			<circle cx="58" cy="312" r="14" fill={skin} />
			{/* torso blazer */}
			<path d="M60 205 Q62 180 95 175 L165 175 Q198 180 200 205 L195 310 L65 310 Z" fill={C.yellow} />
			<path d="M110 175 L130 240 L150 175 Z" fill="#FFFFFF" />
			<circle cx="130" cy="262" r="4" fill="#B88A00" />
			<circle cx="130" cy="286" r="4" fill="#B88A00" />
			{/* right arm (pointing) */}
			<g transform={`rotate(${pointAngle} 188 210)`}>
				<rect x="170" y="200" width="36" height="110" rx="18" fill={C.yellow} />
				<circle cx="188" cy="312" r="14" fill={skin} />
			</g>
			{/* head with tudung */}
			<g transform={`rotate(${nod} 130 160)`}>
				<path d="M60 120 Q60 40 130 38 Q200 40 200 120 L210 200 Q130 230 50 200 Z" fill="#4A90D9" />
				<ellipse cx="130" cy="122" rx="52" ry="58" fill={skin} />
				<path d="M78 98 Q130 60 182 98 Q170 70 130 66 Q90 70 78 98 Z" fill="#4A90D9" />
				<path d="M75 92 Q130 58 185 92" stroke="#3A78BD" strokeWidth="5" fill="none" />
				<ellipse cx="110" cy="122" rx="8" ry={11 * blink} fill="#2B1B10" />
				<ellipse cx="150" cy="122" rx="8" ry={11 * blink} fill="#2B1B10" />
				<circle cx="113" cy="118" r="3" fill="#fff" opacity={blink} />
				<circle cx="153" cy="118" r="3" fill="#fff" opacity={blink} />
				<path d="M98 104 Q110 98 120 103" stroke="#3B2414" strokeWidth="4" fill="none" strokeLinecap="round" />
				<path d="M140 103 Q150 98 162 104" stroke="#3B2414" strokeWidth="4" fill="none" strokeLinecap="round" />
				<circle cx="96" cy="145" r="9" fill="#F08A7A" opacity="0.45" />
				<circle cx="164" cy="145" r="9" fill="#F08A7A" opacity="0.45" />
				<path d={`M115 152 Q130 ${152 + mouth * 1.5} 145 152`} fill="#B03A3A" stroke="#7A2020" strokeWidth="2.5" />
			</g>
		</svg>
	);
};
