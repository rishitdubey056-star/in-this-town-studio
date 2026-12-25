import React from 'react';
import {Composition} from 'remotion';
import {ShadowStory} from './compositions/ShadowStory';
import {ShadowTest} from './compositions/ShadowTest';
import {shadowAnticipationEpisode} from './episodes/shadow-anticipation';

export const Root: React.FC = () => (
	<>
		<Composition
			id="ShadowTest"
			component={ShadowTest}
			durationInFrames={450}
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{episode: shadowAnticipationEpisode}}
		/>
		<Composition
			id="ShadowStory"
			component={ShadowStory}
			durationInFrames={shadowAnticipationEpisode.durationSeconds * shadowAnticipationEpisode.fps}
			fps={shadowAnticipationEpisode.fps}
			width={shadowAnticipationEpisode.width}
			height={shadowAnticipationEpisode.height}
		/>
	</>
);
