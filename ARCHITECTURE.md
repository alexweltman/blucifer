# Working on Blucifer

Open index.html directly or serve this directory unchanged. Keep the relative paths intact when deploying. There is no build step.

## Where to edit

- **index.html** contains the canvas, styles and script load order. Classic scripts share a global scope so the game works under file://. A top-level call needs all its dependencies loaded first. In particular, input.js defines release() before blucifer.js calls reset(). Load new scripts before game.js.
- **js/game.js** starts the animation loop. **js/engine/** handles physics, input, drawing, sound, scenes, checkpoints and campaign storage. Start with physics.js for step() and draw.js for draw().
- **js/player/** covers Blucifer, weapons, reloading, melee and powers. **js/enemies/** covers enemy behavior, damage, deaths and bosses.
- **js/levels/** contains shared room logic and one folder per location. Check room-entry.js, room-renderer.js and interactions.js when connecting a new area. Keep existing checkpoint IDs stable for saved games.
- **js/cinematic/** handles the opening and awakening. The panels live in **assets/opening/**.

## Audio

- **audio/voiceovers/** holds dialogue, narration and announcements. Paths resolve relative to index.html.
- **audio/sfx/** holds the effect banks and strikes.wav. See js/engine/audio.js for playback.
- **audio/music/** holds sepulchre.mp3 and five compressed tracks wrapped in scripts. The browser can load those scripts locally without fetching file URLs. js/engine/score.js decodes them on demand and blends loop boundaries.

### Replacing music

From the directory containing index.html, export to a new file or import a replacement with Python 3. Import replaces the selected cue without transcoding.

```sh
python3 tools/music.py export plaza original.mp3
python3 tools/music.py import plaza replacement.mp3
```

The current cues are cell (prison), plaza (restaurant and waterfall), cavern (cave) terminal (airport) and lab (Subterranean Anomaly). Terminal and lab use M4A and the others use MP3. Set period, overlap and volume in js/engine/score.js. The track must cover period plus overlap in seconds, plus 0.25 seconds for cues without intro. Listen through the loop point after replacement.

## Smoke test

Open the local game, check the title screen and start New Game in a fresh browser profile. Pause and press C for isolated checkpoints. Test movement, jumping, firing, reload and retry. Check the elevator music transition, walk into and out of the cave, then pause and resume. Reload and verify Load Game still restores the campaign. Check the browser console for missing assets and startup errors.
