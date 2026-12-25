import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ShadowScene} from '../three/ShadowScene';
import {Captions} from '../components/Captions';
import type {EpisodeConfig} from '../types';

const RemotionAudio = Audio as unknown as React.ComponentType<{src: string; volume: number}>;

export const ShadowTest: React.FC<{episode?: EpisodeConfig}> = ({episode}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const seconds = frame / fps;
	const captions = episode?.captions ?? [
		{start: 0, end: 5, text: 'SHADOW TEST', accent: 'yellow' as const},
		{start: 5, end: 15, text: 'FIVE SECONDS AHEAD', accent: 'white' as const},
	];

	return (
		<AbsoluteFill style={{background: '#9ed8f7'}}>
			{episode?.sfxSrc ? <RemotionAudio src={staticFile(episode.sfxSrc)} volume={0.25} /> : null}
			<ShadowScene frame={frame} fps={fps} shot={seconds < 8 ? 'wide' : seconds < 12 ? 'medium' : 'close'} />
			<Captions seconds={seconds} captions={captions} />
		</AbsoluteFill>
	);
};
