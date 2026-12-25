import React from 'react';
import type {Caption} from '../types';

type CaptionsProps = {
	readonly seconds: number;
	readonly captions: readonly Caption[];
};

export const Captions: React.FC<CaptionsProps> = ({seconds, captions}) => {
	const caption = captions.find((item) => seconds >= item.start && seconds < item.end);
	if (!caption) return null;
	const color = caption.accent === 'yellow' ? '#ffe66d' : '#ffffff';

	return (
		<div
			style={{
				position: 'absolute',
				left: 64,
				right: 64,
				top: 120,
				textAlign: 'center',
				fontFamily: 'Arial Black, Arial, sans-serif',
				fontSize: 76,
				fontWeight: 900,
				lineHeight: 1.03,
				color,
				WebkitTextStroke: '10px #253d64',
				paintOrder: 'stroke fill',
				textTransform: 'uppercase',
			}}
		>
			{caption.text}
		</div>
	);
};
