export type Pose = 'standing' | 'walking' | 'turning' | 'looking' | 'reacting' | 'gesturing';

export type CharacterPose = {
	readonly pose: Pose;
	readonly positionX: number;
	readonly positionZ: number;
	readonly rotationY: number;
	readonly armSwing: number;
	readonly legSwing: number;
	readonly bob: number;
	readonly headTurn: number;
	readonly gesture: number;
};

export const getCharacterPose = (frame: number, fps: number): CharacterPose => {
	const seconds = frame / fps;
	const walking = seconds >= 8 && seconds < 24 || seconds >= 35 && seconds < 50;
	const reacting = seconds >= 24 && seconds < 28 || seconds >= 50;
	const turning = seconds >= 28 && seconds < 35;
	const gesturing = seconds >= 50;
	const cycle = walking ? Math.sin(seconds * 5.2) : 0;

	let pose: Pose = 'standing';
	if (walking) pose = 'walking';
	if (reacting) pose = 'reacting';
	if (turning) pose = 'turning';
	if (gesturing) pose = 'gesturing';

	const positionX =
		seconds >= 8 && seconds < 24
			? (seconds - 8) * 0.30625
			: seconds >= 24 && seconds < 35
				? 4.9
				: seconds >= 35 && seconds < 50
					? 4.9 - (seconds - 35) * 0.2
					: seconds >= 50
						? 1.9
						: 0;
	const positionZ = walking ? 1.2 + Math.sin(seconds * 0.7) * 0.12 : 1.2;

	return {
		pose,
		positionX,
		positionZ,
		rotationY: turning ? Math.sin((seconds - 28) * 0.7) * 0.9 : reacting ? -0.28 : 0,
		armSwing: walking ? cycle * 0.58 : reacting ? -0.7 : gesturing ? Math.sin(seconds * 3) * 0.8 : 0,
		legSwing: walking ? cycle * 0.48 : 0,
		bob: walking ? Math.abs(cycle) * 0.08 : 0,
		headTurn: reacting ? -0.9 : seconds > 18 && seconds < 24 ? Math.sin(seconds) * 0.45 : 0,
		gesture: gesturing ? Math.sin(seconds * 3) : 0,
	};
};
