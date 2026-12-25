import React from 'react';

export const Lighting: React.FC = () => (
	<>
		<hemisphereLight args={['#fff5d6', '#7a8fa6', 2]} />
		<directionalLight
			position={[-8, 14, 8]}
			intensity={3.4}
			color="#fff0c2"
			castShadow
			shadow-mapSize-width={1024}
			shadow-mapSize-height={1024}
		/>
		<ambientLight intensity={0.35} />
	</>
);
