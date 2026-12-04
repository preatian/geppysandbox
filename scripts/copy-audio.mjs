import { copyFile } from 'node:fs/promises';

await copyFile('audio/practice-bgm.mp3', 'dist/src/practice-bgm.mp3');
await copyFile('audio/special-pass-voice.mp3', 'dist/src/special-pass-voice.mp3');
