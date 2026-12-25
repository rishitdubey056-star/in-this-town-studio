import {getCharacterPose} from './AnimationController';

export type ShadowState = {
	readonly positionX: number;
	readonly positionZ: number;
	readonly rotationY: number;
	readonly armSwing: number;
	readonly legSwing: number;
	readonly anticipationSeconds: number;
};

export const getShadowState = (
	frame: number,
	fps: number,
	anticipationSeconds = 5,
): ShadowState => {
	const shadowFrame = Math.max(0, frame - anticipationSeconds * fps);
	const pose = getCharacterPose(shadowFrame, fps);
	return {
		positionX: pose.positionX,
		positionZ: pose.positionZ,
		rotationY: pose.rotationY,
		armSwing: pose.armSwing,
		legSwing: pose.legSwing,
		anticipationSeconds,
	};
};
