import React from 'react';
import {interpolate} from 'remotion';

type SceneTransitionProps = {
	readonly frame: number;
	readonly fps: number;
	readonly durationFrames?: number;
	readonly children: React.ReactNode;
};

export const SceneTransition: React.FC<SceneTransitionProps> = ({
	frame,
	fps,
	durationFrames = 12,
	children,
}) => {
	const opacity = interpolate(frame, [0, durationFrames], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div
			style={{
				width: '100%',
				height: '100%',
				opacity,
				filter: `contrast(${interpolate(frame, [0, durationFrames], [0.72, 1])})`,
			}}
		>
			{children}
		</div>
	);
};
