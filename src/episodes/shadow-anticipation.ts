import type {EpisodeConfig} from '../types';

export const shadowAnticipationEpisode: EpisodeConfig = {
	id: 'shadow-anticipation',
	title: 'In This Town: Five Seconds Ahead',
	durationSeconds: 60,
	fps: 30,
	width: 1080,
	height: 1920,
	narration:
		'In this town, shadows were supposed to follow. Milo noticed his was starting first. At sunrise, it stepped around the corner five seconds before he did. The next night, every shadow turned toward one silent house. Milo raised his hand. Every shadow raised theirs too—except the one beside the door.',
	shots: [
		{start: 0, end: 8, name: 'wide'},
		{start: 8, end: 18, name: 'medium'},
		{start: 18, end: 28, name: 'close'},
		{start: 28, end: 38, name: 'wide'},
		{start: 38, end: 50, name: 'overhead'},
		{start: 50, end: 60, name: 'medium'},
	],
	captions: [
		{start: 0, end: 5, text: 'IN THIS TOWN...', accent: 'white'},
		{start: 5, end: 9, text: 'YOUR SHADOW MOVES FIRST.', accent: 'yellow'},
		{start: 9, end: 18, text: 'ONE MORNING, MILO NOTICED.', accent: 'white'},
		{start: 18, end: 28, text: 'FIVE SECONDS BEFORE HE MOVED.', accent: 'yellow'},
		{start: 28, end: 38, text: 'IT TURNED THE SAME CORNER FIRST.', accent: 'white'},
		{start: 38, end: 50, text: 'THEN EVERY SHADOW LOOKED THIS WAY.', accent: 'yellow'},
		{start: 50, end: 60, text: 'ONE HOUSE. NO SHADOW. ONLY A KNOCK.', accent: 'yellow'},
	],
};
