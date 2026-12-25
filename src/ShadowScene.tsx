import React, {useEffect, useRef} from 'react';
import {continueRender, delayRender} from 'remotion';

type ShadowSceneProps = {
	readonly frame: number;
	readonly shadowOffset?: number;
	readonly shot: 'wide' | 'medium' | 'close';
};

export const ShadowScene: React.FC<ShadowSceneProps> = ({
	frame,
	shadowOffset = 0,
	shot,
}) => {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const readyHandle = delayRender('Rendering shadow scene');
		const context = canvas.getContext('2d');
		if (!context) {
			continueRender(readyHandle);
			return;
		}

		context.clearRect(0, 0, 1080, 1920);
		const gradient = context.createLinearGradient(0, 0, 0, 1920);
		gradient.addColorStop(0, '#9ed8f7');
		gradient.addColorStop(1, '#e7cfa8');
		context.fillStyle = gradient;
		context.fillRect(0, 0, 1080, 1920);

		const scale =
			shot === 'close' ? 1.28 : shot === 'medium' ? 1.08 : 0.82;
		const groundY = shot === 'close' ? 1320 : 1260;

		context.fillStyle = '#d5b887';
		context.fillRect(0, groundY, 1080, 1920 - groundY);
		context.fillStyle = '#c39d65';
		for (let x = -100; x < 1080; x += 150) {
			context.fillRect(x, groundY + 20, 120, 15);
		}

		const buildingColors = ['#efb7b2', '#f6d89a', '#aed7bd', '#b9c8ef', '#d4b2dc'];
		for (let i = 0; i < 7; i++) {
			const x = -80 + i * 195;
			const width = 170;
			const height = 260 + (i % 3) * 90;
			context.fillStyle = buildingColors[i % buildingColors.length];
			context.fillRect(x, groundY - height, width, height);
			context.fillStyle = '#fff6d8';
			context.fillRect(x + 40, groundY - height + 70, 42, 70);
		}

		const walk = Math.sin(frame * 0.18);
		const characterX = 540 + walk * 42;
		const characterY = groundY - 410 * scale;

		context.save();
		context.translate(characterX + shadowOffset * 11, characterY + 390 * scale);
		context.scale(0.9 * scale, 0.22 * scale);
		context.globalAlpha = 0.28;
		context.fillStyle = '#17212f';
		context.beginPath();
		context.ellipse(0, 0, 210, 70, 0, 0, Math.PI * 2);
		context.fill();
		context.restore();

		context.save();
		context.translate(characterX, characterY);
		context.scale(scale, scale);

		context.fillStyle = '#5f7390';
		context.fillRect(-78, 278, 62, 150);
		context.fillRect(16, 278, 62, 150);

		context.fillStyle = '#f4f1e6';
		context.fillRect(-112, 92, 224, 205);

		context.fillStyle = '#b56f45';
		context.fillRect(-145, 118, 58, 170);
		context.fillRect(87, 118, 58, 170);

		context.fillRect(-92, -75, 184, 170);
		context.fillStyle = '#35251f';
		context.fillRect(-92, -75, 184, 36);

		context.fillStyle = '#2a211f';
		context.fillRect(-42, -25, 18, 18);
		context.fillRect(24, -25, 18, 18);
		context.fillStyle = '#f1c4a5';
		context.fillRect(-24, 34, 48, 8);
		context.restore();

		context.save();
		context.translate(characterX + shadowOffset * 42, groundY - 460 * scale);
		context.scale(scale * 0.32, scale * 0.32);
		context.globalAlpha = 0.14;
		context.fillStyle = '#17212f';
		context.fillRect(-112, 92, 224, 205);
		context.fillRect(-92, -75, 184, 170);
		context.restore();

		continueRender(readyHandle);
	}, [frame, shadowOffset, shot]);

	return (
		<canvas
			ref={canvasRef}
			style={{width: '100%', height: '100%', display: 'block'}}
			width={1080}
			height={1920}
		/>
	);
};
