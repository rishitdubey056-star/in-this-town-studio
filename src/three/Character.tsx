import React from 'react';
import type {CharacterPose} from '../animation/AnimationController';

type CharacterProps = {
	readonly pose: CharacterPose;
	readonly color?: string;
	readonly shadowOnly?: boolean;
};

export const Character: React.FC<CharacterProps> = ({
	pose,
	color = '#f4f1e6',
	shadowOnly = false,
}) => {
	const skin = shadowOnly ? '#17212f' : '#b56f45';
	const shirt = shadowOnly ? '#17212f' : color;
	const pants = shadowOnly ? '#17212f' : '#5f7390';
	const opacity = shadowOnly ? 0.72 : 1;

	return (
		<group
			position={[pose.positionX, pose.bob, pose.positionZ]}
			rotation={[0, pose.rotationY, 0]}
			scale={shadowOnly ? 0.92 : 1}
		>
			<mesh castShadow={!shadowOnly} receiveShadow position={[0, 3.2, 0]}>
				<boxGeometry args={[2.1, 2.4, 1.35]} />
				<meshStandardMaterial color={shirt} transparent={shadowOnly} opacity={opacity} />
			</mesh>
			<mesh castShadow={!shadowOnly} position={[0, 5.35, 0]} rotation={[0, pose.headTurn, 0]}>
				<boxGeometry args={[1.75, 1.75, 1.75]} />
				<meshStandardMaterial color={skin} transparent={shadowOnly} opacity={opacity} />
			</mesh>
			<mesh castShadow={!shadowOnly} position={[0, 6.05, -0.02]}>
				<boxGeometry args={[1.82, 0.45, 1.82]} />
				<meshStandardMaterial color={shadowOnly ? '#17212f' : '#35251f'} transparent={shadowOnly} opacity={opacity} />
			</mesh>
			{[-0.78, 0.78].map((x) => (
				<group key={x} position={[x, 3.15, 0]} rotation={[0, 0, pose.armSwing * (x > 0 ? -1 : 1)]}>
					<mesh castShadow={!shadowOnly} position={[0, -0.1, 0]}>
						<boxGeometry args={[0.55, 2.05, 0.55]} />
						<meshStandardMaterial color={skin} transparent={shadowOnly} opacity={opacity} />
					</mesh>
				</group>
			))}
			{[-0.56, 0.56].map((x) => (
				<group key={x} position={[x, 1.05, 0]} rotation={[pose.legSwing * (x > 0 ? 1 : -1), 0, 0]}>
					<mesh castShadow={!shadowOnly}>
						<boxGeometry args={[0.72, 1.85, 0.72]} />
						<meshStandardMaterial color={pants} transparent={shadowOnly} opacity={opacity} />
					</mesh>
				</group>
			))}
			{!shadowOnly && [-0.42, 0.42].map((x) => (
				<mesh key={x} position={[x, 5.42, 0.89]}>
					<boxGeometry args={[0.13, 0.13, 0.04]} />
					<meshBasicMaterial color="#2a211f" />
				</mesh>
			))}
		</group>
	);
};
