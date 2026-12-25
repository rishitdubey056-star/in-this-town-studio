# In This Town Studio - Three.js + Remotion

A reusable vertical-video prototype inspired by the uploaded Roblox-style town-story references.

## Deliverables

- `ShadowTest`: 15-second proof-of-concept for a separately animated shadow.
- `ShadowStory`: 60-second timed story animatic with captions.
- 1080x1920, 30 FPS compositions.
- Procedural block character, pastel town blocks, plank pavement and directional lighting.
- A 60-second original shadow mystery episode.
- A deterministic five-second anticipation system shared by character and shadow animation.
- Reusable town, character, lighting, camera, caption, transition and episode configuration components.

## Requirements

- Node.js 20+
- npm
- Chromium dependencies required by Remotion on your operating system

## Install and run

```bash
npm install
npm run studio
```

Render the short shadow test:

```bash
npm run render:test
```

Render the story animatic:

```bash
npm run render:story
```

Use an explicit browser executable when required:

```bash
npx remotion compositions src/index.ts --browser-executable=/usr/bin/google-chrome
npx remotion render src/index.ts ShadowTest out/shadow-test.mp4 --browser-executable=/usr/bin/google-chrome --frames=0-449
npx remotion render src/index.ts ShadowStory out/shadow-story.mp4 --browser-executable=/usr/bin/google-chrome
```

## Architecture

- `src/three/ShadowScene.tsx` assembles the Three.js scene and cinematic camera.
- `src/three/Town.tsx` provides the procedural town.
- `src/three/Character.tsx` provides the blocky humanoid and independent shadow materials.
- `src/three/Lighting.tsx` controls ambient and directional light.
- `src/animation/AnimationController.ts` calculates deterministic character poses from frame and FPS.
- `src/animation/ShadowController.ts` evaluates the same pose five seconds earlier.
- `src/episodes/shadow-anticipation.ts` owns the episode duration, shots, captions and narration.
- `src/components/Captions.tsx` and `SceneTransition.tsx` provide reusable overlays.

The shadow uses `frame - 5 * fps` for every frame. This makes its position, rotation and limb motion deterministic and ensures it reaches the next pose before the protagonist.

## GitHub Codespaces

Open this repository in a Codespace with at least 4 GB of RAM. Install Node 20 and Chromium dependencies, then run:

```bash
nvm install 20
nvm use 20
npm install
npm run studio
```

Forward the port printed by Remotion Studio. Headless rendering requires an available browser executable. The project has been tested with Node 20 and Google Chrome.

## Audio

Place MP3 or WAV files in `public/audio/`. Set `musicSrc` and `sfxSrc` in an episode configuration as paths beginning with `audio/`, for example `audio/shadow-theme.mp3`. The compositions use Remotion's frame-synchronized `Audio` component.

## Creating an episode

1. Add a new typed episode file in `src/episodes/`.
2. Configure 30 FPS, 1080 x 1920 dimensions, shots and captions.
3. Build the scene with `ShadowScene` and the existing animation controllers.
4. Register a new `Composition` in `src/Root.tsx`.
5. Render with `npx remotion render src/index.ts <CompositionId> out/<file>.mp4`.

## Validation commands

```bash
npm install
npx tsc --noEmit
npx remotion compositions src/index.ts --browser-executable=/usr/bin/google-chrome
npm run render:test -- --browser-executable=/usr/bin/google-chrome --frames=0-449
npm run render:story -- --browser-executable=/usr/bin/google-chrome
```

## Troubleshooting

- If Chromium closes or fails to attach, specify `--browser-executable` and verify that Chrome or Chromium is installed.
- In constrained containers, use `--concurrency=1` and a low resolution build for rapid iteration.
- WebGL availability may be limited in some headless environments. Three.js rendering is most reliable with Chromium GPU flags enabled by the Codespace host.
- Missing fonts or audio should be replaced with local `public/` assets; external network URLs are not recommended for deterministic renders.
