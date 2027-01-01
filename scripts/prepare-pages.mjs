import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [site, published, input = '.'] = process.argv.slice(2);
if (!site || !published) throw new Error('Usage: prepare-pages.mjs SITE PUBLISHED_URL [BUILD_ROOT]');
const origin = new URL(published);
if (!origin.pathname.endsWith('/') || origin.search || origin.hash || origin.username || origin.password ||
    !(origin.protocol === 'https:' || (origin.protocol === 'http:' && origin.hostname === '127.0.0.1'))) {
  throw new Error('Expected an HTTPS site or a loopback preview directory');
}

const names = ['main.js', 'questions.js', 'quiz.js'];
const companions = ['neutral', 'cheer', 'happy', 'sad'].map(pose => `companion-${pose}.webp`);
const webp = /^image\/webp\b/i;
const mp3 = /^audio\/(?:mpeg|mp3)(?:\s*;|$)/i;
const javascript = /^(?:text|application)\/(?:java|ecma)script\b/i;
const importsBanks = /(?<bank>^\s*import\s+(?:[^;'"\r\n]+?\s+from\s+)?(['"])\.\/question-banks\.js\2\s*;?\s*$)|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\x60(?:\\[\s\S]|[^\x60\\])*\x60/gm;
const importsSound = /^\s*import\s+(?:[^;'"\r\n]+?\s+from\s+)?(['"])\.\/sound\.js\1\s*;?\s*$/m;

async function loadSet(read) {
  const files = await Promise.all(names.map(read));
  const entries = files.map((bytes, i) => [names[i], bytes]);
  const main = files[0].toString('utf8');
  if (Array.from(main.matchAll(importsBanks)).some(match => match.groups?.bank)) {
    for (const name of ['question-banks.js', 'oss-db-basic.js', 'oss-db-practical.js']) entries.push([name, await read(name)]);
  }
  if (importsSound.test(main)) entries.push(['sound.js', await read('sound.js')]);
  if (main.includes('./companion-')) {
    entries.push(...await Promise.all(companions.map(async name => [name, await read(name)])));
  }
  if (main.includes('./companion-room.webp')) entries.push(['companion-room.webp', await read('companion-room.webp')]);
  for (const name of ['companion-correct.webp', 'companion-wrong.webp', 'companion-special.webp']) {
    if (main.includes(`./${name}`)) entries.push([name, await read(name)]);
  }
  const sound = entries.find(([name]) => name === 'sound.js')?.[1];
  if (sound?.toString('utf8').includes('./practice-bgm.mp3')) {
    entries.push(['practice-bgm.mp3', await read('practice-bgm.mp3')]);
  }
  if (/^\s*import\s+[^;'"]+\s+from\s+['"]\.\/special-reward\.js['"]\s*;?\s*$/m.test(main)) {
    const name = 'special-reward.js';
    const reward = await read(name);
    entries.push([name, reward]);
    for (const asset of ['companion-special-turn.webp', 'special-pass-voice.mp3']) {
      if (reward.toString('utf8').includes(`./${asset}`)) entries.push([asset, await read(asset)]);
    }
  }
  return entries;
}
const legacy = 'dist/src';
const marker = 'quiz-previous-release';
const entry = /src="\.\/(dist\/src|releases\/[a-f0-9]{64})\/main\.js"/g;
const previous = /<meta name="quiz-previous-release" content="(legacy|[a-f0-9]{64})">/g;
const nonce = randomUUID();

function identify(files) {
  const hash = createHash('sha256');
  for (const [name, bytes] of files) {
    hash.update(`${name}:${bytes.length}\n`);
    hash.update(bytes);
  }
  return hash.digest('hex');
}

async function publishedFile(path, type) {
  const url = new URL(path, origin);
  url.searchParams.set('pages-rollover', nonce);
  const response = await fetch(url, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15_000) });
  if (!response.ok || !type.test(response.headers.get('content-type') ?? '')) {
    throw new Error(`Cannot retain ${path}: HTTP ${response.status} or unexpected content type`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!bytes.length) throw new Error(`Cannot retain empty file ${path}`);
  return bytes;
}

async function writeSet(dir, files) {
  await mkdir(join(site, dir), { recursive: true });
  await Promise.all(files.map(([name, bytes]) => writeFile(join(site, dir, name), bytes, { flag: 'wx' })));
}

const [template, current, oldPage] = await Promise.all([
  readFile(join(input, 'index.html'), 'utf8'),
  loadSet(name => readFile(join(input, legacy, name))),
  publishedFile('index.html', /^text\/html\b/i),
]);
const id = identify(current);
const active = `releases/${id}`;
const html = oldPage.toString('utf8');
const oldEntries = [...html.matchAll(entry)];
const oldMarkers = [...html.matchAll(previous)];
const templateEntries = [...template.matchAll(entry)];
if (oldEntries.length !== 1 || templateEntries.length !== 1 || templateEntries[0][1] !== legacy ||
    !template.includes('</head>') || template.includes(marker)) throw new Error('Unexpected Pages entry');
const oldActive = oldEntries[0][1];
if (oldActive === legacy ? html.includes(marker) : oldMarkers.length !== 1) {
  throw new Error('Unexpected Pages release metadata');
}
const oldPrevious = oldMarkers[0]?.[1];
if (oldActive === `releases/${oldPrevious}`) throw new Error('Previous release matches the active release');
const retained = oldActive === active ? (oldPrevious === 'legacy' ? legacy : `releases/${oldPrevious}`) : oldActive;
const oldFiles = await loadSet(name => publishedFile(`${retained}/${name}`, name.endsWith('.webp') ? webp : name.endsWith('.mp3') ? mp3 : javascript));
if (retained !== legacy && retained !== `releases/${identify(oldFiles)}`) throw new Error('Retained release digest does not match');
const retainedId = retained === legacy ? 'legacy' : retained.slice('releases/'.length);

await mkdir(site);
await writeSet(active, current);
await writeSet(retained, oldFiles);
await writeFile(join(site, 'index.html'), template
  .replace(entry, `src="./${active}/main.js"`)
  .replace('</head>', `  <meta name="${marker}" content="${retainedId}">\n</head>`), { flag: 'wx' });
