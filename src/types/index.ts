export type ShotName = 'wide' | 'medium' | 'close' | 'overhead';

export type CameraShot = {
	readonly start: number;
	readonly end: number;
	readonly name: ShotName;
};

export type Caption = {
	readonly start: number;
	readonly end: number;
	readonly text: string;
	readonly accent?: 'white' | 'yellow';
};

export type EpisodeConfig = {
	readonly id: string;
	readonly title: string;
	readonly durationSeconds: number;
	readonly fps: number;
	readonly width: number;
	readonly height: number;
	readonly captions: readonly Caption[];
	readonly shots: readonly CameraShot[];
	readonly narration?: string;
	readonly musicSrc?: string;
	readonly sfxSrc?: string;
};
