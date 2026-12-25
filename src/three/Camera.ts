import type {ShotName} from '../types';

export type CameraConfig = {
	readonly position: [number, number, number];
	readonly target: [number, number, number];
	readonly fov: number;
};

export const getCameraConfig = (shot: ShotName, frame: number, fps: number): CameraConfig => {
	const drift = Math.sin(frame / fps * 0.35) * 0.25;
	if (shot === 'close') {
		return {position: [2.2 + drift, 4.1, 7.5], target: [0, 3.2, 1], fov: 36};
	}
	if (shot === 'medium') {
		return {position: [5.2 + drift, 5.2, 12], target: [1.5, 2.8, 1], fov: 43};
	}
	if (shot === 'overhead') {
		return {position: [0, 17, 8], target: [1, 0, 1], fov: 48};
	}
	return {position: [8.5 + drift, 7.2, 15], target: [0, 2.5, 0], fov: 50};
};
