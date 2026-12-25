import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {shadowAnticipationEpisode} from '../episodes/shadow-anticipation';
import {Captions} from '../components/Captions';
import {SceneTransition} from '../components/SceneTransition';
import {ShadowScene} from '../three/ShadowScene';

const RemotionAudio = Audio as unknown as React.ComponentType<{src: string; volume: number}>;

export const ShadowStory: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const seconds = frame / fps;
	const shot =
		shadowAnticipationEpisode.shots.find(
			(item) => seconds >= item.start && seconds < item.end,
		)?.name ?? 'wide';

	return (
		<AbsoluteFill style={{background: '#9ed8f7'}}>
			{shadowAnticipationEpisode.musicSrc ? (
				<RemotionAudio src={staticFile(shadowAnticipationEpisode.musicSrc)} volume={0.22} />
			) : null}
			{shadowAnticipationEpisode.sfxSrc ? (
				<RemotionAudio src={staticFile(shadowAnticipationEpisode.sfxSrc)} volume={0.18} />
			) : null}
			<SceneTransition frame={frame} fps={fps} durationFrames={18}>
				<ShadowScene frame={frame} fps={fps} shot={shot} />
			</SceneTransition>
			<Captions seconds={seconds} captions={shadowAnticipationEpisode.captions} />
		</AbsoluteFill>
	);
};
