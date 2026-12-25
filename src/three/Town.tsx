import React from 'react';

const buildingColors = ['#efb7b2', '#f6d89a', '#aed7bd', '#b9c8ef', '#d4b2dc'];

export const Town: React.FC = () => (
	<>
		<mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
			<planeGeometry args={[40, 40]} />
			<meshStandardMaterial color="#afc09f" roughness={1} />
		</mesh>
		<mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 5]}>
			<planeGeometry args={[40, 8]} />
			<meshStandardMaterial color="#777b82" roughness={0.95} />
		</mesh>
		{[-8, -4, 0, 4, 8].map((x) => (
			<mesh key={x} receiveShadow position={[x, 0.08, 5]}>
				<boxGeometry args={[2.8, 0.08, 0.12]} />
				<meshStandardMaterial color="#ede7d0" />
			</mesh>
		))}
		{[-12, -7, -2, 3, 8, 13].map((x, i) => {
			const width = 3.2 + (i % 2) * 0.7;
			const height = 3.4 + (i % 3) * 1.25;
			return (
				<group key={x} position={[x, height / 2, -7 - (i % 2) * 2]}>
					<mesh castShadow receiveShadow>
						<boxGeometry args={[width, height, 2.8]} />
						<meshStandardMaterial color={buildingColors[i % buildingColors.length]} roughness={0.82} />
					</mesh>
					<mesh position={[0, 0.2, 1.43]}>
						<planeGeometry args={[1, 1.25]} />
						<meshStandardMaterial color="#fff5c7" emissive="#fff0ad" emissiveIntensity={0.15} />
					</mesh>
					<mesh position={[0, 1.1, 1.43]}>
						<boxGeometry args={[0.2, 0.2, 0.05]} />
						<meshStandardMaterial color="#4a4b55" />
					</mesh>
				</group>
			);
		})}
		{[-10, -3, 4, 11].map((x) => (
			<group key={x} position={[x, 0, 2.5]}>
				<mesh castShadow position={[0, 2.6, 0]}>
					<boxGeometry args={[0.12, 5.2, 0.12]} />
					<meshStandardMaterial color="#394655" />
				</mesh>
				<mesh position={[0, 5.2, 0]}>
					<boxGeometry args={[1.1, 0.18, 0.18]} />
					<meshStandardMaterial color="#394655" />
				</mesh>
				<mesh position={[0.5, 5.05, 0]}>
					<sphereGeometry args={[0.22, 12, 12]} />
					<meshStandardMaterial color="#fff0a1" emissive="#ffd86a" emissiveIntensity={1.4} />
				</mesh>
			</group>
		))}
	</>
);
