import { copyFile } from 'node:fs/promises';

await Promise.all(['neutral', 'cheer', 'happy', 'sad', 'room', 'correct', 'wrong', 'special', 'special-turn'].map(pose => {
  const name = `companion-${pose}.webp`;
  return copyFile(`assets/${name}`, `dist/src/${name}`);
}));
