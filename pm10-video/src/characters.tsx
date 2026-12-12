import React from 'react';
import {useCurrentFrame, Img, staticFile} from 'remotion';

export const C = {
	blue: '#010066',
	blue2: '#0A1A8F',
	red: '#CC0001',
	yellow: '#FFCC00',
	white: '#FFFFFF',
	cream: '#FFF8E7',
};


type CharProps = {
	talking?: boolean;
	wave?: boolean;
	point?: boolean;
	scale?: number;
	offset?: number;
};

const Figure: React.FC<{src: string; h: number; ratio: number; talking?: boolean; active?: boolean; offset: number}> = ({src, h, ratio, talking, active, offset}) => {
	const frame = useCurrentFrame() + offset;
	const breathe = 1 + Math.sin(frame / 18) * 0.012;
	const sway = Math.sin(frame / 40) * (active ? 2.2 : 1.2);
	const bounce = talking ? Math.abs(Math.sin(frame / 6)) * -6 : 0;
	const w = h * ratio;
	return (
		<div style={{position: 'relative', width: w, height: h + 20}}>
			<div style={{position: 'absolute', left: w * 0.1, right: w * 0.1, bottom: 0, height: 26, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', filter: 'blur(4px)', transform: `scaleX(${1 - bounce / 120})`}} />
			<Img
				src={staticFile(src)}
				style={{position: 'absolute', left: 0, bottom: 12, width: w, height: h, transformOrigin: '50% 100%', transform: `translateY(${bounce}px) rotate(${sway}deg) scaleY(${breathe})`}}
			/>
		</div>
	);
};

export const Anwar: React.FC<CharProps> = ({talking, wave, scale = 1, offset = 0}) => (
	<Figure src="anwar.png" h={520 * scale} ratio={901 / 2122} talking={talking} active={wave} offset={offset} />
);

export const Aina: React.FC<CharProps> = ({talking, point, scale = 1, offset = 37}) => (
	<Figure src="aina.png" h={440 * scale} ratio={897 / 1908} talking={talking} active={point} offset={offset} />
);
