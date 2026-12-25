import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {getCharacterPose} from '../animation/AnimationController';
import {getShadowState} from '../animation/ShadowController';
import {getCameraConfig} from './Camera';
import {Character} from './Character';
import {Lighting} from './Lighting';
import {Town} from './Town';
import type {ShotName} from '../types';

type ShadowSceneProps = {
	readonly frame: number;
	readonly fps: number;
	readonly shot: ShotName;
};

const CinematicCamera: React.FC<{readonly config: ReturnType<typeof getCameraConfig>}> = ({
	config,
}) => {
	const {camera} = useThree();
	React.useEffect(() => {
		camera.position.set(...config.position);
		camera.lookAt(...config.target);
		camera.updateProjectionMatrix();
	}, [camera, config]);
	return null;
};

export const ShadowScene: React.FC<ShadowSceneProps> = ({frame, fps, shot}) => {
	const pose = getCharacterPose(frame, fps);
	const shadow = getShadowState(frame, fps, 5);
	const camera = getCameraConfig(shot, frame, fps);
	const headless =
		typeof navigator !== 'undefined' &&
		navigator.userAgent.toLowerCase().includes('headlesschrome');

	if (headless) {
		const walk = Math.sin(frame * 0.18);
		const scale = shot === 'close' ? 1.25 : shot === 'medium' ? 1.08 : shot === 'overhead' ? 0.82 : 0.88;
		const characterX = 540 + pose.positionX * 55 + walk * 20;
		const characterY = shot === 'overhead' ? 980 : shot === 'close' ? 1120 : 1040;
		const shadowOffset = Math.sin(frame / fps * 0.5) * 18;
		const shadowX = 540 + shadow.positionX * 55 + shadowOffset;

		return (
			<div
				style={{
					position: 'relative',
					width: 1080,
					height: 1920,
					overflow: 'hidden',
					background: 'linear-gradient(#9ed8f7 0%, #dfe8bb 68%, #c6a978 68%, #c6a978 100%)',
				}}
			>
				{[-80, 110, 300, 490, 680, 870].map((x, index) => (
					<div
						key={x}
						style={{
							position: 'absolute',
							left: x,
							bottom: shot === 'overhead' ? 720 : 1120,
							width: 150,
							height: 300 + (index % 3) * 110,
							background: ['#efb7b2', '#f6d89a', '#aed7bd', '#b9c8ef', '#d4b2dc'][index % 5],
							boxShadow: '18px 18px 0 rgba(74,82,94,0.12)',
						}}
					/>
				))}
				<div
					style={{
						position: 'absolute',
						left: shadowX - 180,
						top: characterY + 250,
						width: 360,
						height: 90,
						borderRadius: '50%',
						background: 'rgba(23,33,47,0.28)',
						transform: `rotate(${pose.rotationY * 8}deg)`,
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: characterX - 85 * scale,
						top: characterY - 410 * scale,
						width: 170 * scale,
						height: 410 * scale,
						transform: `rotate(${pose.rotationY * 12}deg)`,
					}}
				>
					<div style={{position: 'absolute', left: 28 * scale, top: 0, width: 114 * scale, height: 114 * scale, background: '#35251f', borderRadius: 8}}>
						<div style={{position: 'absolute', left: 0, top: 45 * scale, width: 114 * scale, height: 70 * scale, background: '#b56f45', borderRadius: 8}} />
						<div style={{position: 'absolute', left: 24 * scale, top: 73 * scale, width: 12 * scale, height: 12 * scale, background: '#2a211f', borderRadius: 6}} />
						<div style={{position: 'absolute', left: 78 * scale, top: 73 * scale, width: 12 * scale, height: 12 * scale, background: '#2a211f', borderRadius: 6}} />
					</div>
					<div style={{position: 'absolute', left: 5 * scale, top: 105 * scale, width: 160 * scale, height: 175 * scale, background: '#f4f1e6', borderRadius: 8}} />
					<div style={{position: 'absolute', left: 25 * scale, top: 280 * scale, width: 55 * scale, height: 130 * scale, background: '#5f7390', transform: `rotate(${pose.legSwing * 18}deg)`, transformOrigin: 'top'}} />
					<div style={{position: 'absolute', left: 90 * scale, top: 280 * scale, width: 55 * scale, height: 130 * scale, background: '#5f7390', transform: `rotate(${-pose.legSwing * 18}deg)`, transformOrigin: 'top'}} />
				</div>
			</div>
		);
	}

	return (
		<ThreeCanvas
			width={1080}
			height={1920}
			shadows
			orthographic={false}
			camera={{
				position: camera.position,
				fov: camera.fov,
				near: 0.1,
				far: 100,
			}}
			style={{background: '#9ed8f7'}}
		>
			<CinematicCamera config={camera} />
			<Lighting />
			<Town />
			<Character pose={pose} />
			<Character
				pose={{
					...pose,
					positionX: shadow.positionX,
					positionZ: shadow.positionZ + 0.1,
					rotationY: shadow.rotationY,
					armSwing: shadow.armSwing,
					legSwing: shadow.legSwing,
					bob: 0,
					headTurn: 0,
					gesture: 0,
				}}
				shadowOnly
				color="#17212f"
			/>
		</ThreeCanvas>
	);
};
